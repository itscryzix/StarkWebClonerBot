import { ActivityType, Client, Collection, GatewayIntentBits, REST, Routes } from "discord.js";
import { commandDefinitions, handleCommand } from "./commands.js";
import { logger } from "../logger.js";

export async function createDiscordClient(config) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });
  client.commands = new Collection();
  client.once("clientReady", (readyClient) => {
    readyClient.user.setPresence({
      status: "online",
      activities: [{
        name: "Stark Web Cloner | Stark Coder !",
        type: ActivityType.Streaming,
        url: "https://www.twitch.tv/starkwebcloner",
      }],
    });
    logger.info({ user: readyClient.user.tag }, "Discord bot is ready");
  });
  client.on("interactionCreate", async (interaction) => {
    if (!interaction.isChatInputCommand()) return;
    try {
      await handleCommand(interaction);
    } catch (error) {
      logger.error({ err: error, command: interaction.commandName }, "Command failed");
      if (error?.code === 10062 || error?.code === 40060) return;
      const response = { content: "Something went wrong while handling that command." };
      try {
        if (interaction.deferred || interaction.replied) await interaction.editReply(response);
        else await interaction.reply(response);
      } catch (responseError) {
        logger.error({ err: responseError }, "Could not send command error response");
      }
    }
  });
  client.on("error", (error) => {
    logger.error({ err: error }, "Discord client error");
  });

  const rest = new REST({ version: "10" }).setToken(config.discordToken);
  await rest.put(Routes.applicationCommands(config.discordClientId), {
    body: commandDefinitions.map((command) => command.toJSON()),
  });
  await client.login(config.discordToken);
  return client;
}