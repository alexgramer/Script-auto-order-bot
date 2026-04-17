/*
*/

// 🧩 Tambahkan ini di atas!
const fs = require("fs");
const chalk = require("chalk");

module.exports = {
TOKEN: "xxxxxxcx", // Token dari @BotFather
OWNER_ID: "903797347", // ID Telegram owner
urladmin: "https://t.me/alex_gramer",
urlchannel: "https://t.me/ordernokosalex",
idchannel: "-1003752451823", // isi id channel untung notifikasi
botName: "ORDER NOKOS",
version: "10.0.0.0.0.0.0.0.0",
authorName: "Alex Gramer",
ownerName: "Alex",
  
//==============================================[ SETTING IMAGE ]=======//
ppthumb: "https://files.catbox.moe/dkvzfv.mp4",       // Foto utama bot (/start)

//==============================================[ SETTING RUMAHOTP ]=======//
RUMAHOTP: "xxxxxxxx",
type_ewallet_RUMAHOTP: "dana", 
// Hanya Menerima Type Ewalet : Dana, Gopay, Ovo, ShopeePay, Link Aja ( Ovo, ShopeePay, Link Aja Belom Gw Coba Si😂 )
nomor_pencairan_RUMAHOTP: "085825129006", // Nomor Ewalet Masing Masing
atas_nama_ewallet_RUMAHOTP: "Gusti irawansyah", // Ini Nama A/N Ewalet Masing Masing ( Gak Penting Sih Ini )
UNTUNG_NOKOS: 900,
UNTUNG_DEPOSIT: 900

};

// 🔁 Auto reload jika file config.js diubah
let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log(chalk.blue(">> Update File :"), chalk.black.bgWhite(`${__filename}`));
  delete require.cache[file];
  require(file);
});