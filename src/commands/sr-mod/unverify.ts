import { SlashCommandStringOption, SlashCommandUserOption } from '@discordjs/builders';
import { ResponsiveSlashCommandSubcommandBuilder } from '@interactionHandling/commandBuilders.js';
import EMBEDS from '@resources/embeds.js';
import { getSnowflakeMap } from '@utils.js';
import chalk from 'chalk';
import { GuildMemberRoleManager } from 'discord.js';

export default new ResponsiveSlashCommandSubcommandBuilder()
  .setName('unverify')
  .setDescription('Unverify a user from the server')
  .addUserOption(new SlashCommandUserOption()
    .setName('user')
    .setDescription('The user to unverify')
    .setRequired(true)
  )
  .addStringOption(new SlashCommandStringOption()
    .setName('reason')
    .setDescription('The reason this user is being unverified')
    .setRequired(true)
    .setMaxLength(256)
  )
  .setResponse(async (interaction, _interactionHandler, _command) => {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) return;

    await interaction.deferReply({ ephemeral: true });

    const SNOWFLAKE_MAP = await getSnowflakeMap();

    const IS_SR_STAFF_MEMBER =
      interaction.member?.roles instanceof GuildMemberRoleManager ?
        interaction.member.roles.cache.hasAny(...SNOWFLAKE_MAP.Sr_Staff_Roles) :
        interaction.member?.roles?.some(r => (<string[]>interaction.member?.roles).includes(r)) ?? false;

    if (!IS_SR_STAFF_MEMBER) {
      await interaction.followUp({ content: 'You do not have permission to use this command.', ephemeral: true });
      return;
    }

    const member = interaction.options.getMember('user');
    const user = member.user || interaction.options.getUser('user', true);

    if (!member) {
      await interaction.followUp({ content: 'This user could not be found within the server.', ephemeral: true });
      return;
    }

    if (!SNOWFLAKE_MAP.Verified_Roles.length || !SNOWFLAKE_MAP.Verified_Roles.some(role => (<GuildMemberRoleManager>member.roles).resolve(role))) {
      await interaction.followUp({ content: 'This user is not verified.', ephemeral: true });
      return;
    }

    const reason = interaction.options.getString('reason', true);

    await (<GuildMemberRoleManager>member.roles).remove(SNOWFLAKE_MAP.Verified_Roles, reason).catch((error) => {
      interaction.followUp('Failed to unverify user. Please check the console logs.');
      console.error(chalk.redBright(error));
      return;
    });

    await interaction.followUp({ content: `Successfully unverified ${user.tag}.`, ephemeral: true });

    const LOG_CHANNELS = SNOWFLAKE_MAP.Mod_Logs_Channels['verify'] ?? SNOWFLAKE_MAP.Mod_Logs_Channels['default'] ?? [];

    let notified = false;

    for (const MOD_LOG_CHANNEL of LOG_CHANNELS) {
      const LOG_CHANNEL = await interaction.client.channels.fetch(MOD_LOG_CHANNEL).catch(() => null);
      if (!LOG_CHANNEL?.isTextBased()) continue;

      await LOG_CHANNEL.send({
        content: notified ? '' : SNOWFLAKE_MAP.Admin_Roles.map(u => `<@&${u}>`).join(' '),
        embeds: [await EMBEDS.unverifyNotice(user, interaction.user, reason)],
        allowedMentions: { parse: [], roles: SNOWFLAKE_MAP.Admin_Roles },
      });

      notified = true;
    }
  })
