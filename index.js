const mineflayer = require('mineflayer');
const chalk = require('chalk');
const config = require('./config.json');

const createBot = (useOffline = false) => {
    const options = {
        host: config.host,
        port: config.port,
        username: config.username,
        version: config.version
    };
    
    if (useOffline) {
        options.auth = 'offline';
    }
    
    return mineflayer.createBot(options);
}

let bot = createBot();

function startAntiAFK() {
    setInterval(() => {
        if (bot.entity) {
            bot.setControlState('jump', true);
            bot.setControlState('forward', true);
            
            setTimeout(() => {
                bot.setControlState('jump', false);
                bot.setControlState('forward', false);
                bot.look(bot.entity.yaw + (Math.random() * 2 - 1), bot.entity.pitch);
            }, 200);
        }
    }, 3000);
}

bot.on('error', (err) => {
    console.log(chalk.red('╔════ BŁĄD ════╗'));
    console.log(chalk.red(`║ ${err.toString()}`));
    console.log(chalk.red('╚═════════════╝'));
    
    if (err.toString().includes('authentication failed')) {
        console.log(chalk.yellow('║ Przełączanie na tryb offline...'));
        bot = createBot(true);
        setupBot(bot);
    }
});

function setupBot(bot) {
    bot.on('message', (message) => {
        let text = message.toString();
        text = text
            .replace(/§0/g, chalk.black)
            .replace(/§1/g, chalk.blue)
            .replace(/§2/g, chalk.green)
            .replace(/§3/g, chalk.cyan)
            .replace(/§4/g, chalk.red)
            .replace(/§5/g, chalk.magenta)
            .replace(/§6/g, chalk.yellow)
            .replace(/§7/g, chalk.white)
            .replace(/§8/g, chalk.gray)
            .replace(/§9/g, chalk.blue)
            .replace(/§a/g, chalk.green)
            .replace(/§b/g, chalk.cyan)
            .replace(/§c/g, chalk.red)
            .replace(/§d/g, chalk.magenta)
            .replace(/§e/g, chalk.yellow)
            .replace(/§f/g, chalk.white)
            .replace(/§l/g, chalk.bold)
            .replace(/§n/g, chalk.underline)
            .replace(/§o/g, chalk.italic)
            .replace(/§r/g, chalk.reset);

        console.log(`[CHAT] ${text}`);
    });

    process.stdin.on('data', (input) => {
        const command = input.toString().trim();
        if (command.startsWith('/')) {
            bot.chat(command);
        } else {
            bot.chat(command);
        }
    });

    bot.on('spawn', () => {
        console.log(chalk.green('╔════ POŁĄCZONO ════╗'));
        console.log(chalk.green('║ Bot jest na serwerze!'));
        console.log(chalk.green('║ Anti-AFK: Aktywne'));
        console.log(chalk.green('╚══════════════════╝'));
        
        setTimeout(() => {
            startAntiAFK();
            console.log(chalk.green('[AFK] System anti-AFK uruchomiony'));
        }, 1000);
    });

    let reconnectAttempts = 0;
    const maxReconnectAttempts = 240;
    
    bot.on('end', () => {
        console.log(chalk.yellow('[RECONNECT] Próba ponownego połączenia...'));
        
        if (reconnectAttempts >= maxReconnectAttempts) {
            console.log(chalk.red('[ERROR] Przekroczono limit prób połączenia (20 minut). Bot zostanie zatrzymany.'));
            process.exit(1);
            return;
        }

        setTimeout(() => {
            reconnectAttempts++;
            console.log(chalk.yellow(`[RECONNECT] Próba ${reconnectAttempts}/${maxReconnectAttempts}`));
            bot = createBot(bot.options.auth === 'offline');
            setupBot(bot);
        }, 5000);
    });
    
    bot._client.on('entity_update', (packet) => {
        try {
            if (!packet || !bot.entities) return;
            const entity = bot.entities[packet.entityId];
            if (!entity) return;
        } catch (err) {
            console.log(chalk.yellow('[WARNING] Błąd aktualizacji entity, pomijam...'));
        }
    });
}

setupBot(bot);
