const fs = require("fs");
const { TelegramClient } = require("telegram");
const { StringSession } = require("telegram/sessions");
const schedule = require("node-schedule");

// ---------- Konfigurasi ----------
const account = {
  name: "Akun 1",
  apiId: 29587265,
  apiHash: "4111592828f7580d6b87b6d7199e59f5",
  session: new StringSession("1BQANOTEuMTA4LjU2LjIwMAG7UdUzqZdxwCBEaGATsUYgEDocABv3RWzTy45UX6QSJeNY1PKj+n7IZceMd1iWw1BRslAMgvdCALv3VLD2bO3Xmpe776H+cAk4FkKtTj3IdQ+oRjL8h2vZnuhqVfjzpMsWk1k6ArXE++3a2Mmm/d1YWGlAQtyFRhwwXstYuQgUFTsYgTk7FcvsNGh4wNpDzQDRMXk0yqRtJbu1OBamy3NxsqsnvIOrf1B1xTfUzAFN5/sJEcna+kyXEjFV0f5I2a6ZbRcQW4lZ4f1E36sooef9QSKVQEf2sdohyTXZ75v0Mi3Va6kGj12gveSyCLhIoH3NaQivuVnzQ37nEQhSDj1ujQ=="),
};

const groupUsernames = ["@lpm_seme_uke", "@lpmSemeUkeRpA", "@lpm_seme_uke_rpx"];

const messageToSend = `
ch b0k*p bxb https://t.me/+GDXb7qYaLytkNDA1

ch b0k*p bxb https://t.me/+GDXb7qYaLytkNDA1

ch b0k*p bxb https://t.me/+GDXb7qYaLytkNDA1

ch b0k*p bxb https://t.me/+GDXb7qYaLytkNDA1

ch b0k*p bxb https://t.me/+GDXb7qYaLytkNDA1
#seme #uke #area
`.trim();

// ---------- Fungsi Utility ----------
function logToFile(message) {
  const logFilePath = "telegram_log_akun1.txt";
  const maxSizeBytes = 1 * 1024 * 1024; // 1 MB

  try {
    // Cek ukuran file
    if (fs.existsSync(logFilePath)) {
      const stats = fs.statSync(logFilePath);
      if (stats.size > maxSizeBytes) {
        // Kosongkan file jika terlalu besar
        fs.truncateSync(logFilePath, 0);
        console.log("[LOG] File log terlalu besar, dikosongkan.");
      }
    }
  } catch (err) {
    console.error("[LOG] Gagal cek/truncate file log:", err.message);
  }

  try {
    const logMsg = `[${new Date().toISOString()}] ${message}\n`;
    fs.appendFileSync(logFilePath, logMsg);
  } catch (err) {
    console.error("[LOG] Gagal menulis ke file log:", err.message);
  }
}

async function sendMessage() {
  const client = new TelegramClient(account.session, account.apiId, account.apiHash, {
    connectionRetries: 5,
    autoReconnect: true,
    useWSS: false,
    timeout: 10000,
  });

  let resultLog = `🔁 ${account.name} mulai mengirim pesan...\n`;

  try {
    await client.connect();

    for (const group of groupUsernames) {
      try {
        if (!group.startsWith("@")) throw new Error("Username grup tidak valid");
        await client.sendMessage(group, { message: messageToSend });

        const msg = `✅ Berhasil kirim ke ${group}`;
        resultLog += msg + "\n";
        console.log(`[${account.name}] ${msg}`);

        await new Promise(r => setTimeout(r, 1000));
      } catch (err) {
        const msg = `❌ Gagal kirim ke ${group}: ${err.message}`;
        resultLog += msg + "\n";
        console.error(`[${account.name}] ${msg}`);
      }
    }
  } catch (err) {
    const msg = `❗ Gagal koneksi/autentikasi: ${err.message}`;
    resultLog += msg + "\n";
    console.error(`[${account.name}] ${msg}`);
  } finally {
    try {
      await client.disconnect();
    } catch (err) {
      console.error(`[${account.name}] ⚠️ Gagal disconnect: ${err.message}`);
    }
    logToFile(resultLog);
  }
}

// ---------- Penjadwalan ----------
schedule.scheduleJob("0,20,40 * * * *", async () => {
  console.log(`\n[${new Date().toISOString()}] Menjalankan ${account.name}`);
  await sendMessage();
});

console.log("Bot Akun 1 aktif dan dijadwalkan setiap menit ke 0, 20, dan 40...");
