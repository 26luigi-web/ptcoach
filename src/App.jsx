import { useState, useEffect } from "react";

const colors = {
  bg: "#0A0A0F", surface: "#12121A", card: "#1A1A26", border: "#252535",
  accent: "#E8FF47", text: "#F0F0F8", muted: "#7070A0",
  danger: "#FF4757", success: "#2ED573", blue: "#4A90E2", orange: "#FF9F43",
};

const TARIFFE = [25, 30, 40, 50, 60];

// ─── DATI INIZIALI ────────────────────────────────────────────────────────────
const mockClientsBase = [
  { id:5, name:"Luigi Martinelli", age:54, goal:"Forza", sessions:0, progress:95, avatar:"LM", tag:"VIP", weight:"83kg", height:"181cm", nextSession:"—", phone:"392 2160660", email:"26luigi@gmail.com", joinDate:"Mag 2025", bf:"—", birthDate:"02/09/1970", via:"Via Porto 120", paese:"Chiari (BS)", notes:"Ex calciatore professionista. Fascia 3 · Livello Elite.", program:"Metodo Performance — Elite", progressData:[85,87,88,90,91,92,93,94,94,95,95,95], history:[], tariffa:0, pagamentoFineMese:false, palestra:"Bellini", palestraIndirizzo:"Via Carlo Lanza 28, Iseo (BS)" },
  { id:6, name:"Michele Bortolotti", age:37, goal:"Forza", sessions:7, progress:0, avatar:"MB", tag:"Attivo", weight:"75kg", height:"170cm", nextSession:"Lun 18:45", phone:"340 879 4660", email:"—", joinDate:"Mag 2025", bf:"—", birthDate:"07/11/1988", via:"—", paese:"—", notes:"Lun 18:45 · Gio 18:45 · Palestra Bellini.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"28 Mag", type:"Scheda B · Upper Pull",  duration:"60 min", rating:5},
    {date:"25 Mag", type:"Scheda A · Petto e Dorso",   duration:"60 min", rating:5},
    {date:"21 Mag", type:"Scheda B · Gambe + Braccia", duration:"60 min", rating:5},
    {date:"18 Mag", type:"Scheda A · Petto e Dorso",   duration:"60 min", rating:5},
    {date:"11 Mag", type:"Scheda A · Petto e Dorso",   duration:"60 min", rating:5},
    {date:"07 Mag", type:"Scheda B · Gambe + Braccia", duration:"60 min", rating:5},
    {date:"04 Mag", type:"Scheda A · Petto e Dorso",   duration:"60 min", rating:5},
  ], tariffa:40, pagamentoFineMese:true, palestra:"Bellini", palestraIndirizzo:"Via Carlo Lanza 28, Iseo (BS)" },
  { id:27, name:"Andrea Cesari", age:35, goal:"Forza", sessions:0, progress:0, avatar:"AC", tag:"Nuovo", weight:"—", height:"—", nextSession:"Lun 18:45", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Lun 18:45 · Gio 18:45 · Sab 17:00 · Si allena con Luigi, Michele e Battista · Palestra Bellini. Info complete lunedì.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[], tariffa:0, pagamentoFineMese:false, palestra:"Bellini", palestraIndirizzo:"Via Carlo Lanza 28, Iseo (BS)" },
  { id:24, name:"Battista Bellini", age:37, goal:"Forza", sessions:0, progress:0, avatar:"BB", tag:"Nuovo", weight:"83kg", height:"—", nextSession:"Lun 18:45", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Lun 18:45 · Gio 18:45 · Sab 17:00 · Si allena con Luigi e Michele · Palestra Bellini.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[], tariffa:0, pagamentoFineMese:false, palestra:"Bellini", palestraIndirizzo:"Via Carlo Lanza 28, Iseo (BS)" },
  { id:26, name:"Ilaria Treccani", age:0, goal:"—", sessions:2, progress:0, avatar:"IT", tag:"Attivo", weight:"—", height:"—", nextSession:"Mar 15:30", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Mar 15:30 · Gio 15:30 · €15 fine mese. Info e scheda da definire.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"28 Mag", type:"Sessione",               duration:"60 min", rating:5},
    {date:"26 Mag", type:"Prima sessione", duration:"60 min", rating:5},
  ], tariffa:15, pagamentoFineMese:true },
  { id:7, name:"Gianfranco Mingardi", age:85, goal:"Forza Funzionale", sessions:10, progress:0, avatar:"GM", tag:"Attivo", weight:"79kg", height:"176cm", nextSession:"Lun 11:00", phone:"329 097 132", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"22/03/1941", via:"Via Carlo Bonardi Traversa 47/51", paese:"Iseo (BS)", notes:"Lun+Mer+Ven 11:00 · Total Body.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"29 Mag", type:"Total Body",         duration:"60 min", rating:5},
    {date:"27 Mag", type:"Total Body",                         duration:"60 min", rating:5},
    {date:"25 Mag", type:"Total Body", duration:"60 min", rating:5},
    {date:"22 Mag", type:"Total Body", duration:"60 min", rating:5},
    {date:"18 Mag", type:"Total Body", duration:"60 min", rating:5},
    {date:"13 Mag", type:"Total Body", duration:"60 min", rating:5},
    {date:"11 Mag", type:"Total Body", duration:"60 min", rating:5},
    {date:"08 Mag", type:"Total Body", duration:"60 min", rating:5},
    {date:"06 Mag", type:"Total Body", duration:"60 min", rating:5},
    {date:"04 Mag", type:"Total Body", duration:"60 min", rating:5},
  ], tariffa:40, pagamentoFineMese:true },
  { id:8, name:"Alice Festa", age:48, goal:"Forza Funzionale", sessions:9, progress:0, avatar:"AF", tag:"Attivo", weight:"72kg", height:"169cm", nextSession:"Lun 11:00", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"03/12/1977", via:"Via Lumetti 4", paese:"Coccaglio", notes:"Lun 11:00 · Mer 17:00 · Ven 11:00.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"29 Mag", type:"Scheda Alice",        duration:"60 min", rating:5},
    {date:"27 Mag", type:"Scheda Mercoledì · Gambe + Circuito", duration:"60 min", rating:5},
    {date:"25 Mag", type:"Scheda Alice",           duration:"60 min", rating:5},
    {date:"22 Mag", type:"Scheda Alice",           duration:"60 min", rating:5},
    {date:"20 Mag", type:"Scheda Alice",           duration:"60 min", rating:5},
    {date:"18 Mag", type:"Scheda Alice",           duration:"60 min", rating:5},
    {date:"15 Mag", type:"Scheda Alice",           duration:"60 min", rating:5},
    {date:"13 Mag", type:"Scheda Alice",           duration:"60 min", rating:5},
    {date:"11 Mag", type:"Scheda Alice",           duration:"60 min", rating:5},
  ], tariffa:40, pagamentoFineMese:false },
  { id:9, name:"Fabio Martinelli", age:55, goal:"Forza", sessions:9, progress:0, avatar:"FM", tag:"Attivo", weight:"98kg", height:"188cm", nextSession:"Lun 12:00", phone:"339 412 4401", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"27/10/1970", via:"Via Porto 62", paese:"Riva di Solto", notes:"Lun 12:00 · Mer 12:00 · Ven 16:00.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"22 Mag", type:"Scheda A · Parte Alta",      duration:"60 min", rating:5},
    {date:"20 Mag", type:"Scheda B · Gambe + Braccia", duration:"60 min", rating:5},
    {date:"18 Mag", type:"Scheda A · Parte Alta",      duration:"60 min", rating:5},
    {date:"15 Mag", type:"Scheda A · Parte Alta",      duration:"60 min", rating:5},
    {date:"13 Mag", type:"Scheda B · Gambe + Braccia", duration:"60 min", rating:5},
    {date:"11 Mag", type:"Scheda A · Parte Alta",      duration:"60 min", rating:5},
    {date:"08 Mag", type:"Scheda A · Parte Alta",      duration:"60 min", rating:5},
    {date:"06 Mag", type:"Scheda B · Gambe + Braccia", duration:"60 min", rating:5},
    {date:"04 Mag", type:"Scheda A · Parte Alta",      duration:"60 min", rating:5},
  ], tariffa:40, pagamentoFineMese:true },
  { id:10, name:"Alessandra Inverardi", age:0, goal:"Condizionamento", sessions:4, progress:0, avatar:"AI", tag:"Attivo", weight:"—", height:"—", nextSession:"Mar 18:15", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Mar 18:15 · Ven 17:15.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"26 Mag", type:"Scheda Martedì · Forza",    duration:"60 min", rating:5},
    {date:"22 Mag", type:"Scheda Venerdì · Circuito", duration:"60 min", rating:5},
    {date:"15 Mag", type:"Scheda Venerdì · Circuito", duration:"60 min", rating:5},
    {date:"11 Mag", type:"Scheda Venerdì · Circuito", duration:"60 min", rating:5},
  ], tariffa:30, pagamentoFineMese:false },
  { id:11, name:"Paolo Bonetti", age:33, goal:"Forza", sessions:5, progress:0, avatar:"PB", tag:"Attivo", weight:"67kg", height:"167cm", nextSession:"Mar 13:30", phone:"320 339 3027", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"21/04/1993", via:"—", paese:"—", notes:"Mar 13:30 · Gio 13:30.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"21 Mag", type:"Scheda A · Parte Alta",      duration:"60 min", rating:5},
    {date:"14 Mag", type:"Scheda B · Gambe + Braccia", duration:"60 min", rating:5},
    {date:"12 Mag", type:"Scheda A · Parte Alta",      duration:"60 min", rating:5},
    {date:"07 Mag", type:"Scheda B · Gambe + Braccia", duration:"60 min", rating:5},
    {date:"05 Mag", type:"Scheda A · Parte Alta",      duration:"60 min", rating:5},
  ], tariffa:40, pagamentoFineMese:true },
  { id:12, name:"Simone Cominardi", age:52, goal:"—", sessions:6, progress:0, avatar:"SC", tag:"Attivo", weight:"98kg", height:"185cm", nextSession:"Lun 16:00", phone:"348 133 2218", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"03/02/1974", via:"Via X Giornate 4", paese:"—", notes:"Lun 16:00 · Ven 18:15.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"25 Mag", type:"Scheda Lunedì · Circuiti", duration:"60 min", rating:5},
    {date:"22 Mag", type:"Sessione",                 duration:"60 min", rating:5},
    {date:"18 Mag", type:"Sessione",                 duration:"60 min", rating:5},
    {date:"15 Mag", type:"Sessione",                 duration:"60 min", rating:5},
    {date:"11 Mag", type:"Sessione",                 duration:"60 min", rating:5},
    {date:"08 Mag", type:"Sessione",                 duration:"60 min", rating:5},
    {date:"04 Mag", type:"Sessione",                 duration:"60 min", rating:5},
  ], tariffa:25, pagamentoFineMese:false },
  { id:16, name:"Silvano Lancini", age:0, goal:"—", sessions:7, progress:0, avatar:"SL", tag:"Attivo", weight:"—", height:"—", nextSession:"Mar 10:30", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Mar 10:30 €25 · Gio 10:30 €40 · Fine mese. Info e scheda da definire.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"28 Mag", type:"Sessione · Giovedì",    duration:"60 min", rating:5},
    {date:"26 Mag", type:"Sessione · Martedì", duration:"60 min", rating:5},
    {date:"21 Mag", type:"Sessione · Giovedì", duration:"60 min", rating:5},
    {date:"19 Mag", type:"Sessione · Martedì", duration:"60 min", rating:5},
    {date:"14 Mag", type:"Sessione · Giovedì", duration:"60 min", rating:5},
    {date:"12 Mag", type:"Sessione · Martedì", duration:"60 min", rating:5},
    {date:"07 Mag", type:"Sessione · Giovedì", duration:"60 min", rating:5},
    {date:"05 Mag", type:"Sessione · Martedì", duration:"60 min", rating:5},
  ], tariffa:40, pagamentoFineMese:true },
  { id:17, name:"Valentina", age:16, goal:"Corso collettivo", sessions:10, progress:0, avatar:"VA", tag:"Attivo", weight:"53kg", height:"167cm", nextSession:"Lun 14:00", phone:"339 450 5924", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"22/09/2009", via:"—", paese:"—", notes:"Lun/Mer/Ven 14:00 · Corso collettivo · €15 fine mese.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"27 Mag", type:"Corso collettivo",                    duration:"60 min", rating:5},
    {date:"25 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"20 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"18 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"15 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"13 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"11 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"08 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"06 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"04 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
  ], tariffa:15, pagamentoFineMese:true },
  { id:18, name:"Nicole", age:0, goal:"Corso collettivo", sessions:10, progress:0, avatar:"NI", tag:"Attivo", weight:"—", height:"—", nextSession:"Lun 14:00", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Lun/Mer/Ven 14:00 · Corso collettivo · €15 fine mese.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"29 Mag", type:"Corso collettivo",    duration:"60 min", rating:5},
    {date:"25 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"22 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"20 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"18 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"15 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"13 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"11 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"08 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"06 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"04 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
  ], tariffa:15, pagamentoFineMese:true },
  { id:19, name:"Flora", age:0, goal:"Corso collettivo", sessions:8, progress:0, avatar:"FL", tag:"Attivo", weight:"—", height:"—", nextSession:"Lun 14:00", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Lun/Mer/Ven 14:00 · Corso collettivo · €15 fine mese.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"22 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"20 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"18 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"15 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"13 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"11 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"08 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"06 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"04 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
  ], tariffa:15, pagamentoFineMese:true },
  { id:20, name:"Flora 2", age:32, goal:"Corso collettivo", sessions:11, progress:0, avatar:"F2", tag:"Attivo", weight:"70kg", height:"165cm", nextSession:"Lun 14:00", phone:"334 337 1486", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"13/02/1994", via:"—", paese:"—", notes:"Lun/Mer/Ven 14:00 · Corso collettivo · €15 fine mese.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"29 Mag", type:"Corso collettivo",    duration:"60 min", rating:5},
    {date:"27 Mag", type:"Corso collettivo",                    duration:"60 min", rating:5},
    {date:"25 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"22 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"20 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"18 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"15 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"13 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"11 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"08 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"06 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
    {date:"04 Mag", type:"Corso collettivo", duration:"60 min", rating:5},
  ], tariffa:15, pagamentoFineMese:true },
  { id:21, name:"Maurizio", age:0, goal:"Coaching PNL", sessions:2, progress:0, avatar:"MA", tag:"Attivo", weight:"—", height:"—", nextSession:"Mer 16:00", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Mer 16:00 · Coaching PNL · €60 paga subito.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"27 Mag", type:"Coaching PNL", duration:"60 min", rating:5},
    {date:"20 Mag", type:"Coaching PNL", duration:"60 min", rating:5},
  ], tariffa:60, pagamentoFineMese:false },
  { id:22, name:"Carlo Villani", age:34, goal:"—", sessions:1, progress:0, avatar:"CV", tag:"Attivo", weight:"142kg", height:"198cm", nextSession:"Mar 15:15", phone:"333 974 4168", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"21/01/1992", via:"Via Impera", paese:"Coccaglio", notes:"Mar 15:15 · Gio 15:15 · €25 fine mese. Info e scheda da definire.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"26 Mag", type:"Sessione", duration:"60 min", rating:5},
  ], tariffa:25, pagamentoFineMese:true },
  { id:13, name:"Luca Polini", age:0, goal:"—", sessions:0, progress:0, avatar:"LP", tag:"Nuovo", weight:"—", height:"—", nextSession:"—", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Lun 12:00 · Mer 12:00 · Ven 12:00. Scheda da definire.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[], tariffa:40, pagamentoFineMese:false },
  { id:14, name:"Gianni Capurso", age:0, goal:"Forza Funzionale", sessions:8, progress:0, avatar:"GC", tag:"Attivo", weight:"—", height:"—", nextSession:"Mar 12:30", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Mar 12:30 · Gio 12:30. Coppia con Chiara.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"29 Mag", type:"Scheda Total Body",   duration:"60 min", rating:5},
    {date:"27 Mag", type:"Scheda Total Body",                   duration:"60 min", rating:5},
    {date:"25 Mag", type:"Scheda Total Body",          duration:"60 min", rating:5},
    {date:"19 Mag", type:"Scheda Martedì · Total Body", duration:"60 min", rating:5},
    {date:"14 Mag", type:"Scheda Giovedì · Total Body", duration:"60 min", rating:5},
    {date:"12 Mag", type:"Scheda Martedì · Total Body", duration:"60 min", rating:5},
    {date:"07 Mag", type:"Scheda Giovedì · Total Body", duration:"60 min", rating:5},
    {date:"05 Mag", type:"Scheda Martedì · Total Body", duration:"60 min", rating:5},
  ], tariffa:30, pagamentoFineMese:false },
  { id:15, name:"Chiara Capurso", age:0, goal:"Forza Funzionale", sessions:8, progress:0, avatar:"CC", tag:"Attivo", weight:"—", height:"—", nextSession:"Mar 12:30", phone:"—", email:"—", joinDate:"Mag 2026", bf:"—", birthDate:"—", via:"—", paese:"—", notes:"Mar 12:30 · Gio 12:30. Coppia con Gianni.", progressData:[0,0,0,0,0,0,0,0,0,0,0,0], history:[
    {date:"29 Mag", type:"Scheda Total Body",   duration:"60 min", rating:5},
    {date:"27 Mag", type:"Scheda Total Body",                   duration:"60 min", rating:5},
    {date:"25 Mag", type:"Scheda Total Body",          duration:"60 min", rating:5},
    {date:"19 Mag", type:"Scheda Martedì · Total Body", duration:"60 min", rating:5},
    {date:"14 Mag", type:"Scheda Giovedì · Total Body", duration:"60 min", rating:5},
    {date:"12 Mag", type:"Scheda Martedì · Total Body", duration:"60 min", rating:5},
    {date:"07 Mag", type:"Scheda Giovedì · Total Body", duration:"60 min", rating:5},
    {date:"05 Mag", type:"Scheda Martedì · Total Body", duration:"60 min", rating:5},
  ], tariffa:30, pagamentoFineMese:false },
];

const initSessions = [
  {id:200, clientId:6, date:"2026-05-04", type:"Scheda A · Petto e Dorso",  tariffa:40, pagato:false, fineMese:true, note:""},
  {id:201, clientId:6, date:"2026-05-07", type:"Scheda B · Gambe + Braccia", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:202, clientId:6, date:"2026-05-11", type:"Scheda A · Petto e Dorso",  tariffa:40, pagato:false, fineMese:true, note:""},
  {id:300, clientId:7, date:"2026-05-04", type:"Total Body", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:301, clientId:7, date:"2026-05-06", type:"Total Body", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:302, clientId:7, date:"2026-05-08", type:"Total Body", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:303, clientId:7, date:"2026-05-11", type:"Total Body", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:304, clientId:7, date:"2026-05-13", type:"Total Body", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:400, clientId:8, date:"2026-05-04", type:"Scheda Alice", tariffa:40, pagato:true, fineMese:false, note:""},
  {id:401, clientId:8, date:"2026-05-06", type:"Scheda Alice", tariffa:40, pagato:true, fineMese:false, note:""},
  {id:402, clientId:8, date:"2026-05-11", type:"Scheda Alice", tariffa:40, pagato:true, fineMese:false, note:""},
  {id:403, clientId:8, date:"2026-05-13", type:"Scheda Alice", tariffa:40, pagato:true, fineMese:false, note:""},
  {id:500, clientId:9, date:"2026-05-04", type:"Scheda A · Parte Alta", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:501, clientId:9, date:"2026-05-06", type:"Scheda B · Gambe + Braccia",  tariffa:40, pagato:false, fineMese:true, note:""},
  {id:502, clientId:9, date:"2026-05-08", type:"Scheda A · Parte Alta", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:503, clientId:9, date:"2026-05-11", type:"Scheda A · Parte Alta", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:504, clientId:9, date:"2026-05-13", type:"Scheda B · Gambe + Braccia",  tariffa:40, pagato:false, fineMese:true, note:""},
  {id:600, clientId:10, date:"2026-05-11", type:"Scheda Venerdì · Circuito", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:601, clientId:10, date:"2026-05-15", type:"Scheda Venerdì · Circuito", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:700, clientId:11, date:"2026-05-05", type:"Scheda A · Parte Alta",      tariffa:40, pagato:false, fineMese:true, note:""},
  {id:701, clientId:11, date:"2026-05-07", type:"Scheda B · Gambe + Braccia", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:702, clientId:11, date:"2026-05-12", type:"Scheda A · Parte Alta",      tariffa:40, pagato:false, fineMese:true, note:""},
  {id:703, clientId:11, date:"2026-05-14", type:"Scheda B · Gambe + Braccia", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:800, clientId:7,  date:"2026-05-18", type:"Total Body",                 tariffa:40, pagato:false, fineMese:true,  note:""},
  {id:801, clientId:8,  date:"2026-05-18", type:"Scheda Alice",               tariffa:40, pagato:true,  fineMese:false, note:""},
  {id:802, clientId:9,  date:"2026-05-18", type:"Scheda A · Parte Alta",      tariffa:40, pagato:false, fineMese:true,  note:""},
  {id:803, clientId:12, date:"2026-05-04", type:"Sessione", tariffa:25, pagato:true, fineMese:false, note:""},
  {id:805, clientId:12, date:"2026-05-08", type:"Sessione", tariffa:25, pagato:true, fineMese:false, note:""},
  {id:806, clientId:12, date:"2026-05-11", type:"Sessione", tariffa:25, pagato:true, fineMese:false, note:""},
  {id:807, clientId:12, date:"2026-05-15", type:"Sessione", tariffa:25, pagato:true, fineMese:false, note:""},
  {id:808, clientId:12, date:"2026-05-18", type:"Prima sessione", tariffa:25, pagato:true, fineMese:false, note:""},
  // Gianni Capurso — sessioni maggio
  // Chiara Capurso — sessioni maggio
  {id:820, clientId:17, date:"2026-05-04", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:821, clientId:17, date:"2026-05-06", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:822, clientId:17, date:"2026-05-08", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:823, clientId:17, date:"2026-05-11", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:824, clientId:17, date:"2026-05-13", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:825, clientId:17, date:"2026-05-15", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:826, clientId:17, date:"2026-05-18", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:830, clientId:18, date:"2026-05-04", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:831, clientId:18, date:"2026-05-06", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:832, clientId:18, date:"2026-05-08", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:833, clientId:18, date:"2026-05-11", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:834, clientId:18, date:"2026-05-13", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:835, clientId:18, date:"2026-05-15", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:836, clientId:18, date:"2026-05-18", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:840, clientId:19, date:"2026-05-04", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:841, clientId:19, date:"2026-05-06", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:842, clientId:19, date:"2026-05-08", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:843, clientId:19, date:"2026-05-11", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:844, clientId:19, date:"2026-05-13", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:845, clientId:19, date:"2026-05-15", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:846, clientId:19, date:"2026-05-18", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:850, clientId:20, date:"2026-05-04", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:851, clientId:20, date:"2026-05-06", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:852, clientId:20, date:"2026-05-08", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:853, clientId:20, date:"2026-05-11", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:854, clientId:20, date:"2026-05-13", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:855, clientId:20, date:"2026-05-15", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:856, clientId:20, date:"2026-05-18", type:"Corso collettivo", tariffa:15, pagato:false, fineMese:true, note:""},
  {id:811, clientId:16, date:"2026-05-07", type:"Sessione · Giovedì", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:812, clientId:16, date:"2026-05-12", type:"Sessione · Martedì", tariffa:25, pagato:false, fineMese:true, note:""},
  {id:813, clientId:16, date:"2026-05-14", type:"Sessione · Giovedì", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:883, clientId:9, date:"2026-05-15", type:"Scheda A · Parte Alta", tariffa:40, pagato:false, fineMese:true, note:""},
  // Sessioni mancanti — aggiunte in controllo generale
  // Gianfranco
  {id:911, clientId:7, date:"2026-05-22", type:"Total Body", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:912, clientId:7, date:"2026-05-25", type:"Total Body", tariffa:40, pagato:false, fineMese:true, note:""},
  // Alice
  {id:913, clientId:8, date:"2026-05-15", type:"Scheda Alice", tariffa:40, pagato:true, fineMese:false, note:""},
  {id:915, clientId:8, date:"2026-05-20", type:"Scheda Alice", tariffa:40, pagato:true, fineMese:false, note:""},
  {id:916, clientId:8, date:"2026-05-22", type:"Scheda Alice", tariffa:40, pagato:true, fineMese:false, note:""},
  {id:917, clientId:8, date:"2026-05-25", type:"Scheda Alice", tariffa:40, pagato:true, fineMese:false, note:""},
  // Fabio
  {id:919, clientId:9, date:"2026-05-20", type:"Scheda B · Gambe + Braccia", tariffa:40, pagato:false, fineMese:true, note:""},
  {id:920, clientId:9, date:"2026-05-22", type:"Scheda A · Parte Alta",      tariffa:40, pagato:false, fineMese:true, note:""},
  // Silvano
  {id:921, clientId:16, date:"2026-05-05", type:"Sessione · Martedì", tariffa:25, pagato:false, fineMese:true, note:""},
  // Gianni Capurso
  {id:922, clientId:14, date:"2026-05-05", type:"Scheda Martedì · Total Body", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:923, clientId:14, date:"2026-05-07", type:"Scheda Giovedì · Total Body", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:924, clientId:14, date:"2026-05-12", type:"Scheda Martedì · Total Body", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:925, clientId:14, date:"2026-05-14", type:"Scheda Giovedì · Total Body", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:926, clientId:14, date:"2026-05-19", type:"Scheda Martedì · Total Body", tariffa:30, pagato:true, fineMese:false, note:""},
  // Chiara Capurso
  {id:927, clientId:15, date:"2026-05-05", type:"Scheda Martedì · Total Body", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:928, clientId:15, date:"2026-05-07", type:"Scheda Giovedì · Total Body", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:929, clientId:15, date:"2026-05-12", type:"Scheda Martedì · Total Body", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:930, clientId:15, date:"2026-05-14", type:"Scheda Giovedì · Total Body", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:931, clientId:15, date:"2026-05-19", type:"Scheda Martedì · Total Body", tariffa:30, pagato:true, fineMese:false, note:""},
  {id:956, clientId:21, date:"2026-05-27", type:"Coaching PNL", tariffa:60, pagato:true, fineMese:false, note:""},
  // Sessioni mancanti — completate in agenda ma non in cassa
  {id:981, clientId:7,  date:"2026-05-27", type:"Total Body",        tariffa:40, pagato:false, fineMese:true,  note:""},
  {id:982, clientId:7,  date:"2026-05-29", type:"Total Body",        tariffa:40, pagato:false, fineMese:true,  note:""},
  {id:984, clientId:8,  date:"2026-05-27", type:"Scheda Mercoledì",  tariffa:40, pagato:true,  fineMese:false, note:""},
  {id:985, clientId:8,  date:"2026-05-29", type:"Scheda Alice",      tariffa:40, pagato:true,  fineMese:false, note:""},
  {id:987, clientId:6, date:"2026-05-18", type:"Scheda A · Petto e Dorso", tariffa:40, pagato:false, fineMese:true, note:""},
  // 29 maggio
  {id:972, clientId:14, date:"2026-05-29", type:"Scheda Total Body",    tariffa:30, pagato:true,  fineMese:false, note:""},
  {id:973, clientId:15, date:"2026-05-29", type:"Scheda Total Body",    tariffa:30, pagato:true,  fineMese:false, note:""},
  // 28 maggio
  {id:960, clientId:16, date:"2026-05-28", type:"Sessione · Giovedì",       tariffa:40, pagato:false, fineMese:true,  note:""},
  {id:961, clientId:26, date:"2026-05-28", type:"Sessione",                  tariffa:15, pagato:false, fineMese:true,  note:""},
  {id:962, clientId:6,  date:"2026-05-28", type:"Scheda B · Upper Pull",     tariffa:40, pagato:false, fineMese:true,  note:""},
  // 27 maggio
  {id:952, clientId:14, date:"2026-05-27", type:"Scheda Total Body",                  tariffa:30, pagato:true,  fineMese:false, note:""},
  {id:953, clientId:15, date:"2026-05-27", type:"Scheda Total Body",                  tariffa:30, pagato:true,  fineMese:false, note:""},
  {id:954, clientId:17, date:"2026-05-27", type:"Corso collettivo",                   tariffa:15, pagato:false, fineMese:true,  note:""},
  // 26 maggio
  {id:940, clientId:16, date:"2026-05-26", type:"Sessione · Martedì", tariffa:25, pagato:false, fineMese:true,  note:""},
  {id:941, clientId:26, date:"2026-05-26", type:"Sessione",            tariffa:15, pagato:false, fineMese:true,  note:"Prima sessione"},
  {id:942, clientId:22, date:"2026-05-26", type:"Sessione",            tariffa:25, pagato:false, fineMese:true,  note:""},
  {id:943, clientId:10, date:"2026-05-26", type:"Scheda Martedì · Forza", tariffa:30, pagato:true, fineMese:false, note:""},
  // 25 maggio
  {id:902, clientId:14, date:"2026-05-25", type:"Scheda Total Body",       tariffa:30, pagato:true,  fineMese:false, note:""},
  {id:903, clientId:15, date:"2026-05-25", type:"Scheda Total Body",       tariffa:30, pagato:true,  fineMese:false, note:""},
  {id:904, clientId:17, date:"2026-05-25", type:"Corso collettivo",        tariffa:15, pagato:false, fineMese:true,  note:""},
  {id:907, clientId:12, date:"2026-05-25", type:"Scheda Lunedì · Circuiti",tariffa:25, pagato:true,  fineMese:false, note:""},
  {id:908, clientId:6,  date:"2026-05-25", type:"Scheda A · Petto e Dorso",tariffa:40, pagato:false, fineMese:true,  note:""},
  // 22 maggio
  {id:892, clientId:12, date:"2026-05-22", type:"Sessione",                tariffa:25, pagato:true,  fineMese:false, note:""},
  {id:893, clientId:18, date:"2026-05-22", type:"Corso collettivo",        tariffa:15, pagato:false, fineMese:true,  note:""},
  {id:894, clientId:20, date:"2026-05-22", type:"Corso collettivo",        tariffa:15, pagato:false, fineMese:true,  note:""},
  {id:896, clientId:10, date:"2026-05-22", type:"Scheda Venerdì · Circuito", tariffa:30, pagato:true, fineMese:false, note:""},
  // 21 maggio
  {id:884, clientId:16, date:"2026-05-21", type:"Sessione · Giovedì",        tariffa:40, pagato:false, fineMese:true, note:""},
  {id:885, clientId:6,  date:"2026-05-21", type:"Scheda B · Gambe + Braccia",tariffa:40, pagato:false, fineMese:true, note:""},
  {id:886, clientId:11, date:"2026-05-21", type:"Scheda A · Parte Alta",      tariffa:40, pagato:false, fineMese:true, note:""},
  // 20 maggio
  {id:882, clientId:21, date:"2026-05-20", type:"Coaching PNL",            tariffa:60, pagato:true,  fineMese:false, note:"Prima sessione"},
];

const initAppointments = [
  {id:900, clientId:6, clientName:"Michele Bortolotti", date:"2026-05-04", time:"18:45", note:"Scheda A · Petto e Dorso",  stato:"completata", tariffa:40},
  {id:901, clientId:6, clientName:"Michele Bortolotti", date:"2026-05-07", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"completata", tariffa:40},
  {id:902, clientId:6, clientName:"Michele Bortolotti", date:"2026-05-11", time:"18:45", note:"Scheda A · Petto e Dorso",  stato:"completata", tariffa:40},
  {id:910, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-04", time:"11:00", note:"Total Body · Venerdì", stato:"completata", tariffa:40},
  {id:911, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-06", time:"11:00", note:"Total Body · Venerdì", stato:"completata", tariffa:40},
  {id:912, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-08", time:"11:00", note:"Total Body · Venerdì", stato:"completata", tariffa:40},
  {id:913, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-11", time:"11:00", note:"Total Body · Venerdì", stato:"completata", tariffa:40},
  {id:914, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-13", time:"11:00", note:"Total Body · Venerdì", stato:"completata", tariffa:40},
  {id:903, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-15", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  // Dal 18 maggio — Lun + Mer + Ven ore 11:00
  {id:1010, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-18", time:"11:00", note:"Total Body", stato:"completata", tariffa:40},
  {id:1011, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-20", time:"11:00", note:"Total Body — assente", stato:"annullata", tariffa:40},
  {id:1012, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-22", time:"11:00", note:"Total Body", stato:"completata", tariffa:40},
  {id:1013, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-25", time:"11:00", note:"Total Body", stato:"completata", tariffa:40},
  {id:1014, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-27", time:"11:00", note:"Total Body", stato:"completata", tariffa:40},
  {id:1015, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-05-29", time:"11:00", note:"Total Body", stato:"completata", tariffa:40},
  {id:1016, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-01", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:1017, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-03", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:1018, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-05", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:1019, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-08", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:1020, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-10", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  // Alice Festa — Lun 11:00 · Mer 17:00 · Ven 11:00
  {id:905, clientId:8, clientName:"Alice Festa", date:"2026-05-04", time:"11:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  {id:906, clientId:8, clientName:"Alice Festa", date:"2026-05-06", time:"17:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  {id:907, clientId:8, clientName:"Alice Festa", date:"2026-05-11", time:"11:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  {id:908, clientId:8, clientName:"Alice Festa", date:"2026-05-13", time:"17:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  {id:904, clientId:8, clientName:"Alice Festa", date:"2026-05-15", time:"11:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  // Alice Festa — Lun 11:00 · Mer 17:00 · Ven 11:00
  {id:920, clientId:8, clientName:"Alice Festa", date:"2026-05-18", time:"11:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  {id:921, clientId:8, clientName:"Alice Festa", date:"2026-05-20", time:"17:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  {id:922, clientId:8, clientName:"Alice Festa", date:"2026-05-22", time:"11:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  {id:923, clientId:8, clientName:"Alice Festa", date:"2026-05-25", time:"11:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  {id:924, clientId:8, clientName:"Alice Festa", date:"2026-05-27", time:"17:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  {id:925, clientId:8, clientName:"Alice Festa", date:"2026-05-29", time:"11:00", note:"Scheda Alice", stato:"completata", tariffa:40},
  {id:926, clientId:8, clientName:"Alice Festa", date:"2026-06-01", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:927, clientId:8, clientName:"Alice Festa", date:"2026-06-03", time:"17:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:928, clientId:8, clientName:"Alice Festa", date:"2026-06-05", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:929, clientId:8, clientName:"Alice Festa", date:"2026-06-08", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:930, clientId:8, clientName:"Alice Festa", date:"2026-06-10", time:"17:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:931, clientId:8, clientName:"Alice Festa", date:"2026-06-12", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  // Fabio Martinelli — Lun 12:00 · Mer 12:00 · Ven 16:00
  {id:934, clientId:9, clientName:"Fabio Martinelli", date:"2026-05-15", time:"16:00", note:"Scheda A · Parte Alta", stato:"completata", tariffa:40},
  {id:936, clientId:9, clientName:"Fabio Martinelli", date:"2026-05-06", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"completata", tariffa:40},
  {id:937, clientId:9, clientName:"Fabio Martinelli", date:"2026-05-08", time:"16:00", note:"Scheda A · Parte Alta",      stato:"completata", tariffa:40},
  {id:938, clientId:9, clientName:"Fabio Martinelli", date:"2026-05-11", time:"12:00", note:"Scheda A · Parte Alta",      stato:"completata", tariffa:40},
  {id:939, clientId:9, clientName:"Fabio Martinelli", date:"2026-05-13", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"completata", tariffa:40},
  {id:940, clientId:9, clientName:"Fabio Martinelli", date:"2026-05-18", time:"12:00", note:"Scheda A · Parte Alta",      stato:"completata", tariffa:40},
  {id:941, clientId:9, clientName:"Fabio Martinelli", date:"2026-05-20", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"completata", tariffa:40},
  {id:942, clientId:9, clientName:"Fabio Martinelli", date:"2026-05-22", time:"16:00", note:"Scheda A · Parte Alta", stato:"completata", tariffa:40},
  {id:946, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-01", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:947, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-03", time:"12:00", note:"Scheda B · Gambe + Braccia",   stato:"programmata", tariffa:40},
  {id:948, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-05", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:949, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-08", time:"12:00", note:"Scheda B · Gambe + Braccia",   stato:"programmata", tariffa:40},
  {id:950, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-10", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:951, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-12", time:"16:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  // Alessandra Inverardi — Mar 18:15 · Ven 17:15
  {id:968, clientId:10, clientName:"Alessandra Inverardi", date:"2026-05-11", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"completata", tariffa:30},
  {id:969, clientId:10, clientName:"Alessandra Inverardi", date:"2026-05-15", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"completata", tariffa:30},
  {id:970, clientId:10, clientName:"Alessandra Inverardi", date:"2026-05-19", time:"18:15", note:"Scheda Martedì · Forza",    stato:"programmata", tariffa:30},
  {id:972, clientId:10, clientName:"Alessandra Inverardi", date:"2026-05-22", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"completata", tariffa:30},
  {id:974, clientId:10, clientName:"Alessandra Inverardi", date:"2026-05-26", time:"18:15", note:"Scheda Martedì · Forza",    stato:"completata", tariffa:30},
  {id:976, clientId:10, clientName:"Alessandra Inverardi", date:"2026-05-29", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"annullata", tariffa:30},
  {id:978, clientId:10, clientName:"Alessandra Inverardi", date:"2026-06-02", time:"18:15", note:"Scheda Martedì · Forza",    stato:"programmata", tariffa:30},
  {id:980, clientId:10, clientName:"Alessandra Inverardi", date:"2026-06-05", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:982, clientId:10, clientName:"Alessandra Inverardi", date:"2026-06-09", time:"18:15", note:"Scheda Martedì · Forza",    stato:"programmata", tariffa:30},
  {id:984, clientId:10, clientName:"Alessandra Inverardi", date:"2026-06-12", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:990, clientId:11, clientName:"Paolo Bonetti", date:"2026-05-05", time:"13:30", note:"Scheda A · Parte Alta",      stato:"completata", tariffa:40},
  {id:991, clientId:11, clientName:"Paolo Bonetti", date:"2026-05-07", time:"13:30", note:"Scheda B · Gambe + Braccia", stato:"completata", tariffa:40},
  {id:992, clientId:11, clientName:"Paolo Bonetti", date:"2026-05-12", time:"13:30", note:"Scheda A · Parte Alta",      stato:"completata", tariffa:40},
  {id:993, clientId:11, clientName:"Paolo Bonetti", date:"2026-05-14", time:"13:30", note:"Scheda B · Gambe + Braccia", stato:"completata", tariffa:40},
  {id:994, clientId:11, clientName:"Paolo Bonetti", date:"2026-05-19", time:"13:30", note:"Scheda A · Parte Alta",      stato:"programmata", tariffa:40},
  {id:995, clientId:11, clientName:"Paolo Bonetti", date:"2026-05-21", time:"13:30", note:"Scheda A · Parte Alta", stato:"completata", tariffa:40},
  {id:996, clientId:11, clientName:"Paolo Bonetti", date:"2026-05-26", time:"13:30", note:"Scheda A · Parte Alta",      stato:"programmata", tariffa:40},
  {id:997, clientId:11, clientName:"Paolo Bonetti", date:"2026-05-28", time:"13:30", note:"Scheda B · Gambe + Braccia", stato:"annullata", tariffa:40},
  {id:998, clientId:11, clientName:"Paolo Bonetti", date:"2026-06-02", time:"13:30", note:"Scheda A · Parte Alta",      stato:"programmata", tariffa:40},
  {id:999, clientId:11, clientName:"Paolo Bonetti", date:"2026-06-04", time:"13:30", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:1000, clientId:11, clientName:"Paolo Bonetti", date:"2026-06-09", time:"13:30", note:"Scheda A · Parte Alta",     stato:"programmata", tariffa:40},
  {id:1001, clientId:11, clientName:"Paolo Bonetti", date:"2026-06-11", time:"13:30", note:"Scheda B · Gambe + Braccia",stato:"programmata", tariffa:40},
  // Silvano Lancini — Mar 10:30 €25 · Gio 10:30 €40
  {id:1400, clientId:16, clientName:"Silvano Lancini", date:"2026-05-05", time:"10:30", note:"Sessione · Martedì", stato:"completata", tariffa:25},
  {id:1401, clientId:16, clientName:"Silvano Lancini", date:"2026-05-07", time:"10:30", note:"Sessione · Giovedì", stato:"completata", tariffa:40},
  {id:1402, clientId:16, clientName:"Silvano Lancini", date:"2026-05-12", time:"10:30", note:"Sessione · Martedì", stato:"completata", tariffa:25},
  {id:1403, clientId:16, clientName:"Silvano Lancini", date:"2026-05-14", time:"10:30", note:"Sessione · Giovedì", stato:"completata", tariffa:40},
  {id:1404, clientId:16, clientName:"Silvano Lancini", date:"2026-05-19", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:1405, clientId:16, clientName:"Silvano Lancini", date:"2026-05-21", time:"10:30", note:"Sessione · Giovedì", stato:"completata", tariffa:40},
  {id:1406, clientId:16, clientName:"Silvano Lancini", date:"2026-05-26", time:"10:30", note:"Sessione · Martedì", stato:"completata", tariffa:25},
  {id:1407, clientId:16, clientName:"Silvano Lancini", date:"2026-05-28", time:"10:30", note:"Sessione · Giovedì", stato:"completata", tariffa:40},
  {id:1408, clientId:16, clientName:"Silvano Lancini", date:"2026-06-02", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:1409, clientId:16, clientName:"Silvano Lancini", date:"2026-06-04", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:1410, clientId:16, clientName:"Silvano Lancini", date:"2026-06-09", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:1411, clientId:16, clientName:"Silvano Lancini", date:"2026-06-11", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  // Carlo Villani — Mar 15:15 · Gio 15:15
  {id:1700, clientId:22, clientName:"Carlo Villani", date:"2026-05-19", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:1701, clientId:22, clientName:"Carlo Villani", date:"2026-05-21", time:"15:15", note:"Sessione — assente", stato:"annullata", tariffa:25},
  {id:1702, clientId:22, clientName:"Carlo Villani", date:"2026-05-26", time:"15:15", note:"Sessione", stato:"completata", tariffa:25},
  {id:1703, clientId:22, clientName:"Carlo Villani", date:"2026-05-28", time:"15:15", note:"Sessione", stato:"annullata", tariffa:25},
  {id:1704, clientId:22, clientName:"Carlo Villani", date:"2026-06-02", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:1705, clientId:22, clientName:"Carlo Villani", date:"2026-06-04", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:1706, clientId:22, clientName:"Carlo Villani", date:"2026-06-09", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:1707, clientId:22, clientName:"Carlo Villani", date:"2026-06-11", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:1600, clientId:21, clientName:"Maurizio", date:"2026-05-20", time:"16:00", note:"Coaching PNL", stato:"completata", tariffa:60},
  {id:1601, clientId:21, clientName:"Maurizio", date:"2026-05-27", time:"16:00", note:"Coaching PNL", stato:"completata", tariffa:60},
  {id:1602, clientId:21, clientName:"Maurizio", date:"2026-06-03", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:1603, clientId:21, clientName:"Maurizio", date:"2026-06-10", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  // Corso collettivo Lun/Mer/Ven 14:00
  {id:1500, clientId:17, clientName:"Valentina", date:"2026-05-04", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1501, clientId:17, clientName:"Valentina", date:"2026-05-06", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1502, clientId:17, clientName:"Valentina", date:"2026-05-08", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1503, clientId:17, clientName:"Valentina", date:"2026-05-11", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1504, clientId:17, clientName:"Valentina", date:"2026-05-13", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1505, clientId:17, clientName:"Valentina", date:"2026-05-15", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1506, clientId:17, clientName:"Valentina", date:"2026-05-18", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1507, clientId:17, clientName:"Valentina", date:"2026-05-20", time:"14:00", note:"Corso collettivo — annullato", stato:"annullata", tariffa:15},
  {id:1508, clientId:17, clientName:"Valentina", date:"2026-05-22", time:"14:00", note:"Corso collettivo — assente", stato:"annullata", tariffa:15},
  {id:1509, clientId:17, clientName:"Valentina", date:"2026-05-25", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1510, clientId:17, clientName:"Valentina", date:"2026-05-27", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1511, clientId:17, clientName:"Valentina", date:"2026-05-29", time:"14:00", note:"Corso collettivo", stato:"annullata", tariffa:15},
  {id:1520, clientId:18, clientName:"Nicole",    date:"2026-05-04", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1521, clientId:18, clientName:"Nicole",    date:"2026-05-06", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1522, clientId:18, clientName:"Nicole",    date:"2026-05-08", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1523, clientId:18, clientName:"Nicole",    date:"2026-05-11", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1524, clientId:18, clientName:"Nicole",    date:"2026-05-13", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1525, clientId:18, clientName:"Nicole",    date:"2026-05-15", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1526, clientId:18, clientName:"Nicole",    date:"2026-05-18", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1527, clientId:18, clientName:"Nicole", date:"2026-05-20", time:"14:00", note:"Corso collettivo — annullato", stato:"annullata", tariffa:15},
  {id:1528, clientId:18, clientName:"Nicole", date:"2026-05-22", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1529, clientId:18, clientName:"Nicole",    date:"2026-05-25", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:1530, clientId:18, clientName:"Nicole",    date:"2026-05-27", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:1531, clientId:18, clientName:"Nicole",    date:"2026-05-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:1540, clientId:19, clientName:"Flora",     date:"2026-05-04", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1541, clientId:19, clientName:"Flora",     date:"2026-05-06", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1542, clientId:19, clientName:"Flora",     date:"2026-05-08", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1543, clientId:19, clientName:"Flora",     date:"2026-05-11", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1544, clientId:19, clientName:"Flora",     date:"2026-05-13", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1545, clientId:19, clientName:"Flora",     date:"2026-05-15", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1546, clientId:19, clientName:"Flora",     date:"2026-05-18", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1547, clientId:19, clientName:"Flora", date:"2026-05-20", time:"14:00", note:"Corso collettivo — annullato", stato:"annullata", tariffa:15},
  {id:1548, clientId:19, clientName:"Flora", date:"2026-05-22", time:"14:00", note:"Corso collettivo — assente", stato:"annullata", tariffa:15},
  {id:1549, clientId:19, clientName:"Flora",     date:"2026-05-25", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:1550, clientId:19, clientName:"Flora",     date:"2026-05-27", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:1551, clientId:19, clientName:"Flora",     date:"2026-05-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:1560, clientId:20, clientName:"Flora 2",   date:"2026-05-04", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1561, clientId:20, clientName:"Flora 2",   date:"2026-05-06", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1562, clientId:20, clientName:"Flora 2",   date:"2026-05-08", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1563, clientId:20, clientName:"Flora 2",   date:"2026-05-11", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1564, clientId:20, clientName:"Flora 2",   date:"2026-05-13", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1565, clientId:20, clientName:"Flora 2",   date:"2026-05-15", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1566, clientId:20, clientName:"Flora 2",   date:"2026-05-18", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1567, clientId:20, clientName:"Flora 2", date:"2026-05-20", time:"14:00", note:"Corso collettivo — annullato", stato:"annullata", tariffa:15},
  {id:1568, clientId:20, clientName:"Flora 2", date:"2026-05-22", time:"14:00", note:"Corso collettivo", stato:"completata", tariffa:15},
  {id:1569, clientId:20, clientName:"Flora 2",   date:"2026-05-25", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:1570, clientId:20, clientName:"Flora 2",   date:"2026-05-27", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:1571, clientId:20, clientName:"Flora 2",   date:"2026-05-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  // Ilaria Treccani — Mar 15:30 · Gio 15:30
  {id:2100, clientId:26, clientName:"Ilaria Treccani", date:"2026-05-26", time:"15:30", note:"Sessione", stato:"completata", tariffa:15},
  {id:2101, clientId:26, clientName:"Ilaria Treccani", date:"2026-05-28", time:"15:30", note:"Sessione", stato:"completata", tariffa:15},
  {id:2102, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-02", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:2103, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-05", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:2104, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-09", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:2105, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-12", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  // Battista Bellini — Lun 18:45 · Gio 18:45
  {id:1900, clientId:24, clientName:"Battista Bellini", date:"2026-05-25", time:"18:45", note:"Sessione — assente", stato:"annullata", tariffa:0},
  {id:1901, clientId:24, clientName:"Battista Bellini", date:"2026-05-28", time:"18:45", note:"Sessione con Michele", stato:"completata", tariffa:0},
  {id:1902, clientId:24, clientName:"Battista Bellini", date:"2026-06-01", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:1903, clientId:24, clientName:"Battista Bellini", date:"2026-06-04", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:1904, clientId:24, clientName:"Battista Bellini", date:"2026-06-08", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:1905, clientId:24, clientName:"Battista Bellini", date:"2026-06-11", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:499, clientId:9, clientName:"Fabio Martinelli", date:"2026-05-04", time:"12:00", note:"Scheda A · Parte Alta", stato:"completata", tariffa:40},
  {id:1290, clientId:14, clientName:"Gianni Capurso", date:"2026-05-05", time:"12:30", note:"Scheda Martedì · Total Body", stato:"completata", tariffa:30},
  {id:1291, clientId:14, clientName:"Gianni Capurso", date:"2026-05-07", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"completata", tariffa:30},
  {id:1292, clientId:14, clientName:"Gianni Capurso", date:"2026-05-12", time:"12:30", note:"Scheda Martedì · Total Body", stato:"completata", tariffa:30},
  {id:1293, clientId:14, clientName:"Gianni Capurso", date:"2026-05-14", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"completata", tariffa:30},
  {id:1294, clientId:14, clientName:"Gianni Capurso", date:"2026-05-19", time:"12:30", note:"Scheda Martedì · Total Body", stato:"completata", tariffa:30},
  {id:1295, clientId:15, clientName:"Chiara Capurso", date:"2026-05-05", time:"12:30", note:"Scheda Martedì · Total Body", stato:"completata", tariffa:30},
  {id:1296, clientId:15, clientName:"Chiara Capurso", date:"2026-05-07", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"completata", tariffa:30},
  {id:1297, clientId:15, clientName:"Chiara Capurso", date:"2026-05-12", time:"12:30", note:"Scheda Martedì · Total Body", stato:"completata", tariffa:30},
  {id:1298, clientId:15, clientName:"Chiara Capurso", date:"2026-05-14", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"completata", tariffa:30},
  {id:1299, clientId:15, clientName:"Chiara Capurso", date:"2026-05-19", time:"12:30", note:"Scheda Martedì · Total Body", stato:"completata", tariffa:30},
  {id:1301, clientId:14, clientName:"Gianni Capurso", date:"2026-05-21", time:"12:30", note:"Scheda Giovedì · Total Body — assente", stato:"annullata", tariffa:30},
  // Questa settimana Lun/Mer/Ven 12:00
  {id:1320, clientId:14, clientName:"Gianni Capurso", date:"2026-05-25", time:"12:00", note:"Scheda Total Body", stato:"completata", tariffa:30},
  {id:1321, clientId:14, clientName:"Gianni Capurso", date:"2026-05-27", time:"12:00", note:"Scheda Total Body", stato:"completata", tariffa:30},
  {id:1322, clientId:14, clientName:"Gianni Capurso", date:"2026-05-29", time:"12:00", note:"Scheda Total Body", stato:"completata", tariffa:30},
  {id:1304, clientId:14, clientName:"Gianni Capurso", date:"2026-06-02", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:1305, clientId:14, clientName:"Gianni Capurso", date:"2026-06-04", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:1306, clientId:14, clientName:"Gianni Capurso", date:"2026-06-09", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:1307, clientId:14, clientName:"Gianni Capurso", date:"2026-06-11", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:1311, clientId:15, clientName:"Chiara Capurso", date:"2026-05-21", time:"12:30", note:"Scheda Giovedì · Total Body — assente", stato:"annullata", tariffa:30},
  // Questa settimana Lun/Mer/Ven 12:00
  {id:1330, clientId:15, clientName:"Chiara Capurso", date:"2026-05-25", time:"12:00", note:"Scheda Total Body", stato:"completata", tariffa:30},
  {id:1331, clientId:15, clientName:"Chiara Capurso", date:"2026-05-27", time:"12:00", note:"Scheda Total Body", stato:"completata", tariffa:30},
  {id:1332, clientId:15, clientName:"Chiara Capurso", date:"2026-05-29", time:"12:00", note:"Scheda Total Body", stato:"completata", tariffa:30},
  {id:1314, clientId:15, clientName:"Chiara Capurso", date:"2026-06-02", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:1315, clientId:15, clientName:"Chiara Capurso", date:"2026-06-04", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:1316, clientId:15, clientName:"Chiara Capurso", date:"2026-06-09", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:1317, clientId:15, clientName:"Chiara Capurso", date:"2026-06-11", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  // Simone Cominardi — Lun 16:00 · Ven 18:15
  {id:1095, clientId:12, clientName:"Simone Cominardi", date:"2026-05-04", time:"16:00", note:"Sessione", stato:"completata", tariffa:25},
  {id:1096, clientId:12, clientName:"Simone Cominardi", date:"2026-05-08", time:"18:15", note:"Sessione", stato:"completata", tariffa:25},
  {id:1097, clientId:12, clientName:"Simone Cominardi", date:"2026-05-11", time:"16:00", note:"Sessione", stato:"completata", tariffa:25},
  {id:1098, clientId:12, clientName:"Simone Cominardi", date:"2026-05-15", time:"18:15", note:"Sessione", stato:"completata", tariffa:25},
  {id:1100, clientId:12, clientName:"Simone Cominardi", date:"2026-05-18", time:"16:00", note:"Prima sessione", stato:"completata", tariffa:25},
  {id:1101, clientId:12, clientName:"Simone Cominardi", date:"2026-05-22", time:"18:15", note:"Sessione", stato:"completata", tariffa:25},
  {id:1102, clientId:12, clientName:"Simone Cominardi", date:"2026-05-25", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"completata", tariffa:25},
  {id:1103, clientId:12, clientName:"Simone Cominardi", date:"2026-05-29", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:1104, clientId:12, clientName:"Simone Cominardi", date:"2026-06-01", time:"16:00", note:"Sessione", stato:"programmata", tariffa:25},
  {id:1105, clientId:12, clientName:"Simone Cominardi", date:"2026-06-05", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:1106, clientId:12, clientName:"Simone Cominardi", date:"2026-06-08", time:"16:00", note:"Sessione", stato:"programmata", tariffa:25},
  {id:1107, clientId:12, clientName:"Simone Cominardi", date:"2026-06-12", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:1000,clientId:5,clientName:"Luigi Martinelli",   date:"2026-05-14",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"annullata",tariffa:60},
  {id:1001,clientId:6,clientName:"Michele Bortolotti", date:"2026-05-14",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:40},
  {id:1002,clientId:5,clientName:"Luigi Martinelli",   date:"2026-05-18",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"annullata",tariffa:60},
  {id:1003,clientId:6,clientName:"Michele Bortolotti", date:"2026-05-18",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"completata",tariffa:40},
  {id:1004,clientId:5,clientName:"Luigi Martinelli",   date:"2026-05-21",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"annullata",tariffa:60},
  {id:1005,clientId:6,clientName:"Michele Bortolotti", date:"2026-05-21",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"completata",tariffa:40},
  {id:1006,clientId:5,clientName:"Luigi Martinelli",   date:"2026-05-25",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"annullata",tariffa:60},
  {id:1007,clientId:6,clientName:"Michele Bortolotti", date:"2026-05-25", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"completata",tariffa:40},
  {id:1008,clientId:5,clientName:"Luigi Martinelli",   date:"2026-05-28",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:60},
  {id:1009,clientId:6,clientName:"Michele Bortolotti", date:"2026-05-28",time:"18:45",note:"Scheda B · Upper Pull",stato:"completata",tariffa:40},
  {id:1010,clientId:5,clientName:"Luigi Martinelli",   date:"2026-06-01",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:60},
  {id:1011,clientId:6,clientName:"Michele Bortolotti", date:"2026-06-01",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:40},
  {id:1012,clientId:5,clientName:"Luigi Martinelli",   date:"2026-06-04",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:60},
  {id:1013,clientId:6,clientName:"Michele Bortolotti", date:"2026-06-04",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:40},
  {id:1014,clientId:5,clientName:"Luigi Martinelli",   date:"2026-06-08",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:60},
  {id:1015,clientId:6,clientName:"Michele Bortolotti", date:"2026-06-08",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:40},
  {id:1016,clientId:5,clientName:"Luigi Martinelli",   date:"2026-06-11",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:60},
  {id:1017,clientId:6,clientName:"Michele Bortolotti", date:"2026-06-11",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:40},
  {id:1018,clientId:5,clientName:"Luigi Martinelli",   date:"2026-06-15",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:60},
  {id:1019,clientId:6,clientName:"Michele Bortolotti", date:"2026-06-15",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:40},
  {id:1020,clientId:5,clientName:"Luigi Martinelli",   date:"2026-06-18",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:60},
  {id:1021,clientId:6,clientName:"Michele Bortolotti", date:"2026-06-18",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:40},
  {id:1022,clientId:5,clientName:"Luigi Martinelli",   date:"2026-06-22",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:60},
  {id:1023,clientId:6,clientName:"Michele Bortolotti", date:"2026-06-22",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:40},
  {id:1024,clientId:5,clientName:"Luigi Martinelli",   date:"2026-06-25",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:60},
  {id:1025,clientId:6,clientName:"Michele Bortolotti", date:"2026-06-25",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:40},
  {id:1026,clientId:5,clientName:"Luigi Martinelli",   date:"2026-06-29",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:60},
  {id:1027,clientId:6,clientName:"Michele Bortolotti", date:"2026-06-29",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:40},
  {id:1028,clientId:5,clientName:"Luigi Martinelli",   date:"2026-07-02",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:60},
  {id:1029,clientId:6,clientName:"Michele Bortolotti", date:"2026-07-02",time:"18:45",note:"Scheda B · Gambe + Braccia",stato:"programmata",tariffa:40},
  {id:1030,clientId:5,clientName:"Luigi Martinelli",   date:"2026-07-06",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:60},
  {id:1031,clientId:6,clientName:"Michele Bortolotti", date:"2026-07-06",time:"18:45",note:"Scheda A · Petto e Dorso",  stato:"programmata",tariffa:40},
,
  // Gianfranco Mingardi — giugno/settembre 2026
  {id:3005, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-12", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3006, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-15", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3007, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-17", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3008, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-19", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3009, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-22", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3010, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-24", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3011, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-26", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3012, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-06-29", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3013, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-01", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3014, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-03", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3015, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-06", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3016, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-08", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3017, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-10", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3018, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-13", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3019, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-15", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3020, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-17", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3021, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-20", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3022, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-22", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3023, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-24", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3024, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-27", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3025, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-29", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3026, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-07-31", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3027, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-03", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3028, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-05", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3029, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-07", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3030, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-10", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3031, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-12", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3032, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-14", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3033, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-17", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3034, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-19", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3035, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-21", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3036, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-24", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3037, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-26", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3038, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-28", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3039, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-08-31", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3040, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-02", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3041, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-04", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3042, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-07", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3043, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-09", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3044, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-11", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3045, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-14", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3046, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-16", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3047, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-18", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3048, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-21", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3049, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-23", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3050, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-25", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3051, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-28", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  {id:3052, clientId:7, clientName:"Gianfranco Mingardi", date:"2026-09-30", time:"11:00", note:"Total Body", stato:"programmata", tariffa:40},
  // Alice Festa — giugno/settembre 2026
  {id:3059, clientId:8, clientName:"Alice Festa", date:"2026-06-15", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3060, clientId:8, clientName:"Alice Festa", date:"2026-06-17", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3061, clientId:8, clientName:"Alice Festa", date:"2026-06-19", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3062, clientId:8, clientName:"Alice Festa", date:"2026-06-22", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3063, clientId:8, clientName:"Alice Festa", date:"2026-06-24", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3064, clientId:8, clientName:"Alice Festa", date:"2026-06-26", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3065, clientId:8, clientName:"Alice Festa", date:"2026-06-29", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3066, clientId:8, clientName:"Alice Festa", date:"2026-07-01", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3067, clientId:8, clientName:"Alice Festa", date:"2026-07-03", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3068, clientId:8, clientName:"Alice Festa", date:"2026-07-06", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3069, clientId:8, clientName:"Alice Festa", date:"2026-07-08", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3070, clientId:8, clientName:"Alice Festa", date:"2026-07-10", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3071, clientId:8, clientName:"Alice Festa", date:"2026-07-13", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3072, clientId:8, clientName:"Alice Festa", date:"2026-07-15", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3073, clientId:8, clientName:"Alice Festa", date:"2026-07-17", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3074, clientId:8, clientName:"Alice Festa", date:"2026-07-20", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3075, clientId:8, clientName:"Alice Festa", date:"2026-07-22", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3076, clientId:8, clientName:"Alice Festa", date:"2026-07-24", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3077, clientId:8, clientName:"Alice Festa", date:"2026-07-27", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3078, clientId:8, clientName:"Alice Festa", date:"2026-07-29", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3079, clientId:8, clientName:"Alice Festa", date:"2026-07-31", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3080, clientId:8, clientName:"Alice Festa", date:"2026-08-03", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3081, clientId:8, clientName:"Alice Festa", date:"2026-08-05", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3082, clientId:8, clientName:"Alice Festa", date:"2026-08-07", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3083, clientId:8, clientName:"Alice Festa", date:"2026-08-10", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3084, clientId:8, clientName:"Alice Festa", date:"2026-08-12", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3085, clientId:8, clientName:"Alice Festa", date:"2026-08-14", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3086, clientId:8, clientName:"Alice Festa", date:"2026-08-17", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3087, clientId:8, clientName:"Alice Festa", date:"2026-08-19", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3088, clientId:8, clientName:"Alice Festa", date:"2026-08-21", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3089, clientId:8, clientName:"Alice Festa", date:"2026-08-24", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3090, clientId:8, clientName:"Alice Festa", date:"2026-08-26", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3091, clientId:8, clientName:"Alice Festa", date:"2026-08-28", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3092, clientId:8, clientName:"Alice Festa", date:"2026-08-31", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3093, clientId:8, clientName:"Alice Festa", date:"2026-09-02", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3094, clientId:8, clientName:"Alice Festa", date:"2026-09-04", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3095, clientId:8, clientName:"Alice Festa", date:"2026-09-07", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3096, clientId:8, clientName:"Alice Festa", date:"2026-09-09", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3097, clientId:8, clientName:"Alice Festa", date:"2026-09-11", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3098, clientId:8, clientName:"Alice Festa", date:"2026-09-14", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3099, clientId:8, clientName:"Alice Festa", date:"2026-09-16", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3100, clientId:8, clientName:"Alice Festa", date:"2026-09-18", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3101, clientId:8, clientName:"Alice Festa", date:"2026-09-21", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3102, clientId:8, clientName:"Alice Festa", date:"2026-09-23", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  {id:3103, clientId:8, clientName:"Alice Festa", date:"2026-09-25", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3104, clientId:8, clientName:"Alice Festa", date:"2026-09-28", time:"11:00", note:"Scheda Alice", stato:"programmata", tariffa:40},
  {id:3105, clientId:8, clientName:"Alice Festa", date:"2026-09-30", time:"17:00", note:"Scheda Mercoledì · Gambe + Circuito", stato:"programmata", tariffa:40},
  // Fabio Martinelli — giugno/settembre 2026
  {id:3112, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-15", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3113, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-17", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3114, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-19", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3115, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-22", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3116, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-24", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3117, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-26", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3118, clientId:9, clientName:"Fabio Martinelli", date:"2026-06-29", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3119, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-01", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3120, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-03", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3121, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-06", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3122, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-08", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3123, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-10", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3124, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-13", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3125, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-15", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3126, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-17", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3127, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-20", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3128, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-22", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3129, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-24", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3130, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-27", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3131, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-29", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3132, clientId:9, clientName:"Fabio Martinelli", date:"2026-07-31", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3133, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-03", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3134, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-05", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3135, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-07", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3136, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-10", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3137, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-12", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3138, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-14", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3139, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-17", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3140, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-19", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3141, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-21", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3142, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-24", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3143, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-26", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3144, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-28", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3145, clientId:9, clientName:"Fabio Martinelli", date:"2026-08-31", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3146, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-02", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3147, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-04", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3148, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-07", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3149, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-09", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3150, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-11", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3151, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-14", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3152, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-16", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3153, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-18", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3154, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-21", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3155, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-23", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3156, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-25", time:"16:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3157, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-28", time:"12:00", note:"Scheda A · Parte Alta", stato:"programmata", tariffa:40},
  {id:3158, clientId:9, clientName:"Fabio Martinelli", date:"2026-09-30", time:"12:00", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  // Alessandra Inverardi — giugno/settembre 2026
  {id:3163, clientId:10, clientName:"Alessandra Inverardi", date:"2026-06-16", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3164, clientId:10, clientName:"Alessandra Inverardi", date:"2026-06-19", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3165, clientId:10, clientName:"Alessandra Inverardi", date:"2026-06-23", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3166, clientId:10, clientName:"Alessandra Inverardi", date:"2026-06-26", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3167, clientId:10, clientName:"Alessandra Inverardi", date:"2026-06-30", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3168, clientId:10, clientName:"Alessandra Inverardi", date:"2026-07-03", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3169, clientId:10, clientName:"Alessandra Inverardi", date:"2026-07-07", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3170, clientId:10, clientName:"Alessandra Inverardi", date:"2026-07-10", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3171, clientId:10, clientName:"Alessandra Inverardi", date:"2026-07-14", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3172, clientId:10, clientName:"Alessandra Inverardi", date:"2026-07-17", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3173, clientId:10, clientName:"Alessandra Inverardi", date:"2026-07-21", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3174, clientId:10, clientName:"Alessandra Inverardi", date:"2026-07-24", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3175, clientId:10, clientName:"Alessandra Inverardi", date:"2026-07-28", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3176, clientId:10, clientName:"Alessandra Inverardi", date:"2026-07-31", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3177, clientId:10, clientName:"Alessandra Inverardi", date:"2026-08-04", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3178, clientId:10, clientName:"Alessandra Inverardi", date:"2026-08-07", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3179, clientId:10, clientName:"Alessandra Inverardi", date:"2026-08-11", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3180, clientId:10, clientName:"Alessandra Inverardi", date:"2026-08-14", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3181, clientId:10, clientName:"Alessandra Inverardi", date:"2026-08-18", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3182, clientId:10, clientName:"Alessandra Inverardi", date:"2026-08-21", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3183, clientId:10, clientName:"Alessandra Inverardi", date:"2026-08-25", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3184, clientId:10, clientName:"Alessandra Inverardi", date:"2026-08-28", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3185, clientId:10, clientName:"Alessandra Inverardi", date:"2026-09-01", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3186, clientId:10, clientName:"Alessandra Inverardi", date:"2026-09-04", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3187, clientId:10, clientName:"Alessandra Inverardi", date:"2026-09-08", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3188, clientId:10, clientName:"Alessandra Inverardi", date:"2026-09-11", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3189, clientId:10, clientName:"Alessandra Inverardi", date:"2026-09-15", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3190, clientId:10, clientName:"Alessandra Inverardi", date:"2026-09-18", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3191, clientId:10, clientName:"Alessandra Inverardi", date:"2026-09-22", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  {id:3192, clientId:10, clientName:"Alessandra Inverardi", date:"2026-09-25", time:"17:15", note:"Scheda Venerdì · Circuito", stato:"programmata", tariffa:30},
  {id:3193, clientId:10, clientName:"Alessandra Inverardi", date:"2026-09-29", time:"18:15", note:"Scheda Martedì · Forza", stato:"programmata", tariffa:30},
  // Paolo Bonetti — giugno/settembre 2026
  {id:3198, clientId:11, clientName:"Paolo Bonetti", date:"2026-06-16", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3199, clientId:11, clientName:"Paolo Bonetti", date:"2026-06-18", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3200, clientId:11, clientName:"Paolo Bonetti", date:"2026-06-23", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3201, clientId:11, clientName:"Paolo Bonetti", date:"2026-06-25", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3202, clientId:11, clientName:"Paolo Bonetti", date:"2026-06-30", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3203, clientId:11, clientName:"Paolo Bonetti", date:"2026-07-02", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3204, clientId:11, clientName:"Paolo Bonetti", date:"2026-07-07", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3205, clientId:11, clientName:"Paolo Bonetti", date:"2026-07-09", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3206, clientId:11, clientName:"Paolo Bonetti", date:"2026-07-14", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3207, clientId:11, clientName:"Paolo Bonetti", date:"2026-07-16", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3208, clientId:11, clientName:"Paolo Bonetti", date:"2026-07-21", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3209, clientId:11, clientName:"Paolo Bonetti", date:"2026-07-23", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3210, clientId:11, clientName:"Paolo Bonetti", date:"2026-07-28", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3211, clientId:11, clientName:"Paolo Bonetti", date:"2026-07-30", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3212, clientId:11, clientName:"Paolo Bonetti", date:"2026-08-04", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3213, clientId:11, clientName:"Paolo Bonetti", date:"2026-08-06", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3214, clientId:11, clientName:"Paolo Bonetti", date:"2026-08-11", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3215, clientId:11, clientName:"Paolo Bonetti", date:"2026-08-13", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3216, clientId:11, clientName:"Paolo Bonetti", date:"2026-08-18", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3217, clientId:11, clientName:"Paolo Bonetti", date:"2026-08-20", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3218, clientId:11, clientName:"Paolo Bonetti", date:"2026-08-25", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3219, clientId:11, clientName:"Paolo Bonetti", date:"2026-08-27", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3220, clientId:11, clientName:"Paolo Bonetti", date:"2026-09-01", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3221, clientId:11, clientName:"Paolo Bonetti", date:"2026-09-03", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3222, clientId:11, clientName:"Paolo Bonetti", date:"2026-09-08", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3223, clientId:11, clientName:"Paolo Bonetti", date:"2026-09-10", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3224, clientId:11, clientName:"Paolo Bonetti", date:"2026-09-15", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3225, clientId:11, clientName:"Paolo Bonetti", date:"2026-09-17", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3226, clientId:11, clientName:"Paolo Bonetti", date:"2026-09-22", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3227, clientId:11, clientName:"Paolo Bonetti", date:"2026-09-24", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  {id:3228, clientId:11, clientName:"Paolo Bonetti", date:"2026-09-29", time:"13:30", note:"Scheda Total Body", stato:"programmata", tariffa:40},
  // Simone Cominardi — giugno/settembre 2026
  {id:3233, clientId:12, clientName:"Simone Cominardi", date:"2026-06-15", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3234, clientId:12, clientName:"Simone Cominardi", date:"2026-06-19", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3235, clientId:12, clientName:"Simone Cominardi", date:"2026-06-22", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3236, clientId:12, clientName:"Simone Cominardi", date:"2026-06-26", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3237, clientId:12, clientName:"Simone Cominardi", date:"2026-06-29", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3238, clientId:12, clientName:"Simone Cominardi", date:"2026-07-03", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3239, clientId:12, clientName:"Simone Cominardi", date:"2026-07-06", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3240, clientId:12, clientName:"Simone Cominardi", date:"2026-07-10", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3241, clientId:12, clientName:"Simone Cominardi", date:"2026-07-13", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3242, clientId:12, clientName:"Simone Cominardi", date:"2026-07-17", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3243, clientId:12, clientName:"Simone Cominardi", date:"2026-07-20", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3244, clientId:12, clientName:"Simone Cominardi", date:"2026-07-24", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3245, clientId:12, clientName:"Simone Cominardi", date:"2026-07-27", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3246, clientId:12, clientName:"Simone Cominardi", date:"2026-07-31", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3247, clientId:12, clientName:"Simone Cominardi", date:"2026-08-03", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3248, clientId:12, clientName:"Simone Cominardi", date:"2026-08-07", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3249, clientId:12, clientName:"Simone Cominardi", date:"2026-08-10", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3250, clientId:12, clientName:"Simone Cominardi", date:"2026-08-14", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3251, clientId:12, clientName:"Simone Cominardi", date:"2026-08-17", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3252, clientId:12, clientName:"Simone Cominardi", date:"2026-08-21", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3253, clientId:12, clientName:"Simone Cominardi", date:"2026-08-24", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3254, clientId:12, clientName:"Simone Cominardi", date:"2026-08-28", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3255, clientId:12, clientName:"Simone Cominardi", date:"2026-08-31", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3256, clientId:12, clientName:"Simone Cominardi", date:"2026-09-04", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3257, clientId:12, clientName:"Simone Cominardi", date:"2026-09-07", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3258, clientId:12, clientName:"Simone Cominardi", date:"2026-09-11", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3259, clientId:12, clientName:"Simone Cominardi", date:"2026-09-14", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3260, clientId:12, clientName:"Simone Cominardi", date:"2026-09-18", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3261, clientId:12, clientName:"Simone Cominardi", date:"2026-09-21", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  {id:3262, clientId:12, clientName:"Simone Cominardi", date:"2026-09-25", time:"18:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3263, clientId:12, clientName:"Simone Cominardi", date:"2026-09-28", time:"16:00", note:"Scheda Lunedì · Circuiti", stato:"programmata", tariffa:25},
  // Michele Bortolotti — giugno/settembre 2026
  {id:3275, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-09", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3276, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-13", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3277, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-16", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3278, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-20", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3279, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-23", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3280, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-27", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3281, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-30", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3282, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-03", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3283, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-06", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3284, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-10", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3285, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-13", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3286, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-17", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3287, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-20", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3288, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-24", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3289, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-27", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3290, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-31", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3291, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-03", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3292, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-07", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3293, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-10", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3294, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-14", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3295, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-17", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3296, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-21", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  {id:3297, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-24", time:"18:45", note:"Scheda B · Gambe + Braccia", stato:"programmata", tariffa:40},
  {id:3298, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-28", time:"18:45", note:"Scheda A · Petto e Dorso", stato:"programmata", tariffa:40},
  // Battista Bellini — giugno/settembre 2026
  {id:3303, clientId:24, clientName:"Battista Bellini", date:"2026-06-15", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3304, clientId:24, clientName:"Battista Bellini", date:"2026-06-18", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3305, clientId:24, clientName:"Battista Bellini", date:"2026-06-22", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3306, clientId:24, clientName:"Battista Bellini", date:"2026-06-25", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3307, clientId:24, clientName:"Battista Bellini", date:"2026-06-29", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3308, clientId:24, clientName:"Battista Bellini", date:"2026-07-02", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3309, clientId:24, clientName:"Battista Bellini", date:"2026-07-06", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3310, clientId:24, clientName:"Battista Bellini", date:"2026-07-09", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3311, clientId:24, clientName:"Battista Bellini", date:"2026-07-13", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3312, clientId:24, clientName:"Battista Bellini", date:"2026-07-16", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3313, clientId:24, clientName:"Battista Bellini", date:"2026-07-20", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3314, clientId:24, clientName:"Battista Bellini", date:"2026-07-23", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3315, clientId:24, clientName:"Battista Bellini", date:"2026-07-27", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3316, clientId:24, clientName:"Battista Bellini", date:"2026-07-30", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3317, clientId:24, clientName:"Battista Bellini", date:"2026-08-03", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3318, clientId:24, clientName:"Battista Bellini", date:"2026-08-06", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3319, clientId:24, clientName:"Battista Bellini", date:"2026-08-10", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3320, clientId:24, clientName:"Battista Bellini", date:"2026-08-13", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3321, clientId:24, clientName:"Battista Bellini", date:"2026-08-17", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3322, clientId:24, clientName:"Battista Bellini", date:"2026-08-20", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3323, clientId:24, clientName:"Battista Bellini", date:"2026-08-24", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3324, clientId:24, clientName:"Battista Bellini", date:"2026-08-27", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3325, clientId:24, clientName:"Battista Bellini", date:"2026-08-31", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3326, clientId:24, clientName:"Battista Bellini", date:"2026-09-03", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3327, clientId:24, clientName:"Battista Bellini", date:"2026-09-07", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3328, clientId:24, clientName:"Battista Bellini", date:"2026-09-10", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3329, clientId:24, clientName:"Battista Bellini", date:"2026-09-14", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3330, clientId:24, clientName:"Battista Bellini", date:"2026-09-17", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3331, clientId:24, clientName:"Battista Bellini", date:"2026-09-21", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3332, clientId:24, clientName:"Battista Bellini", date:"2026-09-24", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  {id:3333, clientId:24, clientName:"Battista Bellini", date:"2026-09-28", time:"18:45", note:"Sessione con Michele", stato:"programmata", tariffa:0},
  // Gianni Capurso — giugno/settembre 2026
  {id:3338, clientId:14, clientName:"Gianni Capurso", date:"2026-06-16", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3339, clientId:14, clientName:"Gianni Capurso", date:"2026-06-18", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3340, clientId:14, clientName:"Gianni Capurso", date:"2026-06-23", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3341, clientId:14, clientName:"Gianni Capurso", date:"2026-06-25", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3342, clientId:14, clientName:"Gianni Capurso", date:"2026-06-30", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3343, clientId:14, clientName:"Gianni Capurso", date:"2026-07-02", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3344, clientId:14, clientName:"Gianni Capurso", date:"2026-07-07", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3345, clientId:14, clientName:"Gianni Capurso", date:"2026-07-09", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3346, clientId:14, clientName:"Gianni Capurso", date:"2026-07-14", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3347, clientId:14, clientName:"Gianni Capurso", date:"2026-07-16", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3348, clientId:14, clientName:"Gianni Capurso", date:"2026-07-21", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3349, clientId:14, clientName:"Gianni Capurso", date:"2026-07-23", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3350, clientId:14, clientName:"Gianni Capurso", date:"2026-07-28", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3351, clientId:14, clientName:"Gianni Capurso", date:"2026-07-30", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3352, clientId:14, clientName:"Gianni Capurso", date:"2026-08-04", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3353, clientId:14, clientName:"Gianni Capurso", date:"2026-08-06", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3354, clientId:14, clientName:"Gianni Capurso", date:"2026-08-11", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3355, clientId:14, clientName:"Gianni Capurso", date:"2026-08-13", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3356, clientId:14, clientName:"Gianni Capurso", date:"2026-08-18", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3357, clientId:14, clientName:"Gianni Capurso", date:"2026-08-20", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3358, clientId:14, clientName:"Gianni Capurso", date:"2026-08-25", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3359, clientId:14, clientName:"Gianni Capurso", date:"2026-08-27", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3360, clientId:14, clientName:"Gianni Capurso", date:"2026-09-01", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3361, clientId:14, clientName:"Gianni Capurso", date:"2026-09-03", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3362, clientId:14, clientName:"Gianni Capurso", date:"2026-09-08", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3363, clientId:14, clientName:"Gianni Capurso", date:"2026-09-10", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3364, clientId:14, clientName:"Gianni Capurso", date:"2026-09-15", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3365, clientId:14, clientName:"Gianni Capurso", date:"2026-09-17", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3366, clientId:14, clientName:"Gianni Capurso", date:"2026-09-22", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3367, clientId:14, clientName:"Gianni Capurso", date:"2026-09-24", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3368, clientId:14, clientName:"Gianni Capurso", date:"2026-09-29", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  // Chiara Capurso — giugno/settembre 2026
  {id:3373, clientId:15, clientName:"Chiara Capurso", date:"2026-06-16", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3374, clientId:15, clientName:"Chiara Capurso", date:"2026-06-18", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3375, clientId:15, clientName:"Chiara Capurso", date:"2026-06-23", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3376, clientId:15, clientName:"Chiara Capurso", date:"2026-06-25", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3377, clientId:15, clientName:"Chiara Capurso", date:"2026-06-30", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3378, clientId:15, clientName:"Chiara Capurso", date:"2026-07-02", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3379, clientId:15, clientName:"Chiara Capurso", date:"2026-07-07", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3380, clientId:15, clientName:"Chiara Capurso", date:"2026-07-09", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3381, clientId:15, clientName:"Chiara Capurso", date:"2026-07-14", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3382, clientId:15, clientName:"Chiara Capurso", date:"2026-07-16", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3383, clientId:15, clientName:"Chiara Capurso", date:"2026-07-21", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3384, clientId:15, clientName:"Chiara Capurso", date:"2026-07-23", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3385, clientId:15, clientName:"Chiara Capurso", date:"2026-07-28", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3386, clientId:15, clientName:"Chiara Capurso", date:"2026-07-30", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3387, clientId:15, clientName:"Chiara Capurso", date:"2026-08-04", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3388, clientId:15, clientName:"Chiara Capurso", date:"2026-08-06", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3389, clientId:15, clientName:"Chiara Capurso", date:"2026-08-11", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3390, clientId:15, clientName:"Chiara Capurso", date:"2026-08-13", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3391, clientId:15, clientName:"Chiara Capurso", date:"2026-08-18", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3392, clientId:15, clientName:"Chiara Capurso", date:"2026-08-20", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3393, clientId:15, clientName:"Chiara Capurso", date:"2026-08-25", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3394, clientId:15, clientName:"Chiara Capurso", date:"2026-08-27", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3395, clientId:15, clientName:"Chiara Capurso", date:"2026-09-01", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3396, clientId:15, clientName:"Chiara Capurso", date:"2026-09-03", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3397, clientId:15, clientName:"Chiara Capurso", date:"2026-09-08", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3398, clientId:15, clientName:"Chiara Capurso", date:"2026-09-10", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3399, clientId:15, clientName:"Chiara Capurso", date:"2026-09-15", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3400, clientId:15, clientName:"Chiara Capurso", date:"2026-09-17", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3401, clientId:15, clientName:"Chiara Capurso", date:"2026-09-22", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  {id:3402, clientId:15, clientName:"Chiara Capurso", date:"2026-09-24", time:"12:30", note:"Scheda Giovedì · Total Body", stato:"programmata", tariffa:30},
  {id:3403, clientId:15, clientName:"Chiara Capurso", date:"2026-09-29", time:"12:30", note:"Scheda Martedì · Total Body", stato:"programmata", tariffa:30},
  // Silvano Lancini — giugno/settembre 2026
  {id:3408, clientId:16, clientName:"Silvano Lancini", date:"2026-06-16", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3409, clientId:16, clientName:"Silvano Lancini", date:"2026-06-18", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3410, clientId:16, clientName:"Silvano Lancini", date:"2026-06-23", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3411, clientId:16, clientName:"Silvano Lancini", date:"2026-06-25", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3412, clientId:16, clientName:"Silvano Lancini", date:"2026-06-30", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3413, clientId:16, clientName:"Silvano Lancini", date:"2026-07-02", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3414, clientId:16, clientName:"Silvano Lancini", date:"2026-07-07", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3415, clientId:16, clientName:"Silvano Lancini", date:"2026-07-09", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3416, clientId:16, clientName:"Silvano Lancini", date:"2026-07-14", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3417, clientId:16, clientName:"Silvano Lancini", date:"2026-07-16", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3418, clientId:16, clientName:"Silvano Lancini", date:"2026-07-21", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3419, clientId:16, clientName:"Silvano Lancini", date:"2026-07-23", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3420, clientId:16, clientName:"Silvano Lancini", date:"2026-07-28", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3421, clientId:16, clientName:"Silvano Lancini", date:"2026-07-30", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3422, clientId:16, clientName:"Silvano Lancini", date:"2026-08-04", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3423, clientId:16, clientName:"Silvano Lancini", date:"2026-08-06", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3424, clientId:16, clientName:"Silvano Lancini", date:"2026-08-11", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3425, clientId:16, clientName:"Silvano Lancini", date:"2026-08-13", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3426, clientId:16, clientName:"Silvano Lancini", date:"2026-08-18", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3427, clientId:16, clientName:"Silvano Lancini", date:"2026-08-20", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3428, clientId:16, clientName:"Silvano Lancini", date:"2026-08-25", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3429, clientId:16, clientName:"Silvano Lancini", date:"2026-08-27", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3430, clientId:16, clientName:"Silvano Lancini", date:"2026-09-01", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3431, clientId:16, clientName:"Silvano Lancini", date:"2026-09-03", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3432, clientId:16, clientName:"Silvano Lancini", date:"2026-09-08", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3433, clientId:16, clientName:"Silvano Lancini", date:"2026-09-10", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3434, clientId:16, clientName:"Silvano Lancini", date:"2026-09-15", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3435, clientId:16, clientName:"Silvano Lancini", date:"2026-09-17", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3436, clientId:16, clientName:"Silvano Lancini", date:"2026-09-22", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  {id:3437, clientId:16, clientName:"Silvano Lancini", date:"2026-09-24", time:"10:30", note:"Sessione · Giovedì", stato:"programmata", tariffa:40},
  {id:3438, clientId:16, clientName:"Silvano Lancini", date:"2026-09-29", time:"10:30", note:"Sessione · Martedì", stato:"programmata", tariffa:25},
  // Valentina — giugno/settembre 2026
  {id:3439, clientId:17, clientName:"Valentina", date:"2026-06-01", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3440, clientId:17, clientName:"Valentina", date:"2026-06-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3441, clientId:17, clientName:"Valentina", date:"2026-06-05", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3442, clientId:17, clientName:"Valentina", date:"2026-06-08", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3443, clientId:17, clientName:"Valentina", date:"2026-06-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3444, clientId:17, clientName:"Valentina", date:"2026-06-12", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3445, clientId:17, clientName:"Valentina", date:"2026-06-15", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3446, clientId:17, clientName:"Valentina", date:"2026-06-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3447, clientId:17, clientName:"Valentina", date:"2026-06-19", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3448, clientId:17, clientName:"Valentina", date:"2026-06-22", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3449, clientId:17, clientName:"Valentina", date:"2026-06-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3450, clientId:17, clientName:"Valentina", date:"2026-06-26", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3451, clientId:17, clientName:"Valentina", date:"2026-06-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3452, clientId:17, clientName:"Valentina", date:"2026-07-01", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3453, clientId:17, clientName:"Valentina", date:"2026-07-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3454, clientId:17, clientName:"Valentina", date:"2026-07-06", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3455, clientId:17, clientName:"Valentina", date:"2026-07-08", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3456, clientId:17, clientName:"Valentina", date:"2026-07-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3457, clientId:17, clientName:"Valentina", date:"2026-07-13", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3458, clientId:17, clientName:"Valentina", date:"2026-07-15", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3459, clientId:17, clientName:"Valentina", date:"2026-07-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3460, clientId:17, clientName:"Valentina", date:"2026-07-20", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3461, clientId:17, clientName:"Valentina", date:"2026-07-22", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3462, clientId:17, clientName:"Valentina", date:"2026-07-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3463, clientId:17, clientName:"Valentina", date:"2026-07-27", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3464, clientId:17, clientName:"Valentina", date:"2026-07-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3465, clientId:17, clientName:"Valentina", date:"2026-07-31", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3466, clientId:17, clientName:"Valentina", date:"2026-08-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3467, clientId:17, clientName:"Valentina", date:"2026-08-05", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3468, clientId:17, clientName:"Valentina", date:"2026-08-07", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3469, clientId:17, clientName:"Valentina", date:"2026-08-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3470, clientId:17, clientName:"Valentina", date:"2026-08-12", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3471, clientId:17, clientName:"Valentina", date:"2026-08-14", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3472, clientId:17, clientName:"Valentina", date:"2026-08-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3473, clientId:17, clientName:"Valentina", date:"2026-08-19", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3474, clientId:17, clientName:"Valentina", date:"2026-08-21", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3475, clientId:17, clientName:"Valentina", date:"2026-08-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3476, clientId:17, clientName:"Valentina", date:"2026-08-26", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3477, clientId:17, clientName:"Valentina", date:"2026-08-28", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3478, clientId:17, clientName:"Valentina", date:"2026-08-31", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3479, clientId:17, clientName:"Valentina", date:"2026-09-02", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3480, clientId:17, clientName:"Valentina", date:"2026-09-04", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3481, clientId:17, clientName:"Valentina", date:"2026-09-07", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3482, clientId:17, clientName:"Valentina", date:"2026-09-09", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3483, clientId:17, clientName:"Valentina", date:"2026-09-11", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3484, clientId:17, clientName:"Valentina", date:"2026-09-14", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3485, clientId:17, clientName:"Valentina", date:"2026-09-16", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3486, clientId:17, clientName:"Valentina", date:"2026-09-18", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3487, clientId:17, clientName:"Valentina", date:"2026-09-21", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3488, clientId:17, clientName:"Valentina", date:"2026-09-23", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3489, clientId:17, clientName:"Valentina", date:"2026-09-25", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3490, clientId:17, clientName:"Valentina", date:"2026-09-28", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3491, clientId:17, clientName:"Valentina", date:"2026-09-30", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  // Nicole — giugno/settembre 2026
  {id:3492, clientId:18, clientName:"Nicole", date:"2026-06-01", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3493, clientId:18, clientName:"Nicole", date:"2026-06-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3494, clientId:18, clientName:"Nicole", date:"2026-06-05", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3495, clientId:18, clientName:"Nicole", date:"2026-06-08", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3496, clientId:18, clientName:"Nicole", date:"2026-06-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3497, clientId:18, clientName:"Nicole", date:"2026-06-12", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3498, clientId:18, clientName:"Nicole", date:"2026-06-15", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3499, clientId:18, clientName:"Nicole", date:"2026-06-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3500, clientId:18, clientName:"Nicole", date:"2026-06-19", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3501, clientId:18, clientName:"Nicole", date:"2026-06-22", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3502, clientId:18, clientName:"Nicole", date:"2026-06-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3503, clientId:18, clientName:"Nicole", date:"2026-06-26", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3504, clientId:18, clientName:"Nicole", date:"2026-06-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3505, clientId:18, clientName:"Nicole", date:"2026-07-01", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3506, clientId:18, clientName:"Nicole", date:"2026-07-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3507, clientId:18, clientName:"Nicole", date:"2026-07-06", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3508, clientId:18, clientName:"Nicole", date:"2026-07-08", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3509, clientId:18, clientName:"Nicole", date:"2026-07-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3510, clientId:18, clientName:"Nicole", date:"2026-07-13", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3511, clientId:18, clientName:"Nicole", date:"2026-07-15", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3512, clientId:18, clientName:"Nicole", date:"2026-07-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3513, clientId:18, clientName:"Nicole", date:"2026-07-20", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3514, clientId:18, clientName:"Nicole", date:"2026-07-22", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3515, clientId:18, clientName:"Nicole", date:"2026-07-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3516, clientId:18, clientName:"Nicole", date:"2026-07-27", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3517, clientId:18, clientName:"Nicole", date:"2026-07-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3518, clientId:18, clientName:"Nicole", date:"2026-07-31", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3519, clientId:18, clientName:"Nicole", date:"2026-08-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3520, clientId:18, clientName:"Nicole", date:"2026-08-05", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3521, clientId:18, clientName:"Nicole", date:"2026-08-07", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3522, clientId:18, clientName:"Nicole", date:"2026-08-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3523, clientId:18, clientName:"Nicole", date:"2026-08-12", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3524, clientId:18, clientName:"Nicole", date:"2026-08-14", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3525, clientId:18, clientName:"Nicole", date:"2026-08-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3526, clientId:18, clientName:"Nicole", date:"2026-08-19", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3527, clientId:18, clientName:"Nicole", date:"2026-08-21", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3528, clientId:18, clientName:"Nicole", date:"2026-08-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3529, clientId:18, clientName:"Nicole", date:"2026-08-26", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3530, clientId:18, clientName:"Nicole", date:"2026-08-28", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3531, clientId:18, clientName:"Nicole", date:"2026-08-31", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3532, clientId:18, clientName:"Nicole", date:"2026-09-02", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3533, clientId:18, clientName:"Nicole", date:"2026-09-04", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3534, clientId:18, clientName:"Nicole", date:"2026-09-07", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3535, clientId:18, clientName:"Nicole", date:"2026-09-09", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3536, clientId:18, clientName:"Nicole", date:"2026-09-11", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3537, clientId:18, clientName:"Nicole", date:"2026-09-14", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3538, clientId:18, clientName:"Nicole", date:"2026-09-16", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3539, clientId:18, clientName:"Nicole", date:"2026-09-18", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3540, clientId:18, clientName:"Nicole", date:"2026-09-21", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3541, clientId:18, clientName:"Nicole", date:"2026-09-23", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3542, clientId:18, clientName:"Nicole", date:"2026-09-25", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3543, clientId:18, clientName:"Nicole", date:"2026-09-28", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3544, clientId:18, clientName:"Nicole", date:"2026-09-30", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  // Flora — giugno/settembre 2026
  {id:3545, clientId:19, clientName:"Flora", date:"2026-06-01", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3546, clientId:19, clientName:"Flora", date:"2026-06-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3547, clientId:19, clientName:"Flora", date:"2026-06-05", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3548, clientId:19, clientName:"Flora", date:"2026-06-08", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3549, clientId:19, clientName:"Flora", date:"2026-06-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3550, clientId:19, clientName:"Flora", date:"2026-06-12", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3551, clientId:19, clientName:"Flora", date:"2026-06-15", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3552, clientId:19, clientName:"Flora", date:"2026-06-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3553, clientId:19, clientName:"Flora", date:"2026-06-19", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3554, clientId:19, clientName:"Flora", date:"2026-06-22", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3555, clientId:19, clientName:"Flora", date:"2026-06-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3556, clientId:19, clientName:"Flora", date:"2026-06-26", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3557, clientId:19, clientName:"Flora", date:"2026-06-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3558, clientId:19, clientName:"Flora", date:"2026-07-01", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3559, clientId:19, clientName:"Flora", date:"2026-07-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3560, clientId:19, clientName:"Flora", date:"2026-07-06", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3561, clientId:19, clientName:"Flora", date:"2026-07-08", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3562, clientId:19, clientName:"Flora", date:"2026-07-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3563, clientId:19, clientName:"Flora", date:"2026-07-13", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3564, clientId:19, clientName:"Flora", date:"2026-07-15", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3565, clientId:19, clientName:"Flora", date:"2026-07-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3566, clientId:19, clientName:"Flora", date:"2026-07-20", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3567, clientId:19, clientName:"Flora", date:"2026-07-22", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3568, clientId:19, clientName:"Flora", date:"2026-07-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3569, clientId:19, clientName:"Flora", date:"2026-07-27", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3570, clientId:19, clientName:"Flora", date:"2026-07-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3571, clientId:19, clientName:"Flora", date:"2026-07-31", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3572, clientId:19, clientName:"Flora", date:"2026-08-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3573, clientId:19, clientName:"Flora", date:"2026-08-05", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3574, clientId:19, clientName:"Flora", date:"2026-08-07", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3575, clientId:19, clientName:"Flora", date:"2026-08-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3576, clientId:19, clientName:"Flora", date:"2026-08-12", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3577, clientId:19, clientName:"Flora", date:"2026-08-14", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3578, clientId:19, clientName:"Flora", date:"2026-08-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3579, clientId:19, clientName:"Flora", date:"2026-08-19", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3580, clientId:19, clientName:"Flora", date:"2026-08-21", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3581, clientId:19, clientName:"Flora", date:"2026-08-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3582, clientId:19, clientName:"Flora", date:"2026-08-26", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3583, clientId:19, clientName:"Flora", date:"2026-08-28", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3584, clientId:19, clientName:"Flora", date:"2026-08-31", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3585, clientId:19, clientName:"Flora", date:"2026-09-02", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3586, clientId:19, clientName:"Flora", date:"2026-09-04", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3587, clientId:19, clientName:"Flora", date:"2026-09-07", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3588, clientId:19, clientName:"Flora", date:"2026-09-09", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3589, clientId:19, clientName:"Flora", date:"2026-09-11", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3590, clientId:19, clientName:"Flora", date:"2026-09-14", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3591, clientId:19, clientName:"Flora", date:"2026-09-16", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3592, clientId:19, clientName:"Flora", date:"2026-09-18", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3593, clientId:19, clientName:"Flora", date:"2026-09-21", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3594, clientId:19, clientName:"Flora", date:"2026-09-23", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3595, clientId:19, clientName:"Flora", date:"2026-09-25", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3596, clientId:19, clientName:"Flora", date:"2026-09-28", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3597, clientId:19, clientName:"Flora", date:"2026-09-30", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  // Flora 2 — giugno/settembre 2026
  {id:3598, clientId:20, clientName:"Flora 2", date:"2026-06-01", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3599, clientId:20, clientName:"Flora 2", date:"2026-06-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3600, clientId:20, clientName:"Flora 2", date:"2026-06-05", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3601, clientId:20, clientName:"Flora 2", date:"2026-06-08", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3602, clientId:20, clientName:"Flora 2", date:"2026-06-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3603, clientId:20, clientName:"Flora 2", date:"2026-06-12", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3604, clientId:20, clientName:"Flora 2", date:"2026-06-15", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3605, clientId:20, clientName:"Flora 2", date:"2026-06-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3606, clientId:20, clientName:"Flora 2", date:"2026-06-19", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3607, clientId:20, clientName:"Flora 2", date:"2026-06-22", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3608, clientId:20, clientName:"Flora 2", date:"2026-06-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3609, clientId:20, clientName:"Flora 2", date:"2026-06-26", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3610, clientId:20, clientName:"Flora 2", date:"2026-06-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3611, clientId:20, clientName:"Flora 2", date:"2026-07-01", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3612, clientId:20, clientName:"Flora 2", date:"2026-07-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3613, clientId:20, clientName:"Flora 2", date:"2026-07-06", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3614, clientId:20, clientName:"Flora 2", date:"2026-07-08", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3615, clientId:20, clientName:"Flora 2", date:"2026-07-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3616, clientId:20, clientName:"Flora 2", date:"2026-07-13", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3617, clientId:20, clientName:"Flora 2", date:"2026-07-15", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3618, clientId:20, clientName:"Flora 2", date:"2026-07-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3619, clientId:20, clientName:"Flora 2", date:"2026-07-20", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3620, clientId:20, clientName:"Flora 2", date:"2026-07-22", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3621, clientId:20, clientName:"Flora 2", date:"2026-07-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3622, clientId:20, clientName:"Flora 2", date:"2026-07-27", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3623, clientId:20, clientName:"Flora 2", date:"2026-07-29", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3624, clientId:20, clientName:"Flora 2", date:"2026-07-31", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3625, clientId:20, clientName:"Flora 2", date:"2026-08-03", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3626, clientId:20, clientName:"Flora 2", date:"2026-08-05", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3627, clientId:20, clientName:"Flora 2", date:"2026-08-07", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3628, clientId:20, clientName:"Flora 2", date:"2026-08-10", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3629, clientId:20, clientName:"Flora 2", date:"2026-08-12", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3630, clientId:20, clientName:"Flora 2", date:"2026-08-14", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3631, clientId:20, clientName:"Flora 2", date:"2026-08-17", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3632, clientId:20, clientName:"Flora 2", date:"2026-08-19", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3633, clientId:20, clientName:"Flora 2", date:"2026-08-21", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3634, clientId:20, clientName:"Flora 2", date:"2026-08-24", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3635, clientId:20, clientName:"Flora 2", date:"2026-08-26", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3636, clientId:20, clientName:"Flora 2", date:"2026-08-28", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3637, clientId:20, clientName:"Flora 2", date:"2026-08-31", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3638, clientId:20, clientName:"Flora 2", date:"2026-09-02", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3639, clientId:20, clientName:"Flora 2", date:"2026-09-04", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3640, clientId:20, clientName:"Flora 2", date:"2026-09-07", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3641, clientId:20, clientName:"Flora 2", date:"2026-09-09", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3642, clientId:20, clientName:"Flora 2", date:"2026-09-11", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3643, clientId:20, clientName:"Flora 2", date:"2026-09-14", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3644, clientId:20, clientName:"Flora 2", date:"2026-09-16", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3645, clientId:20, clientName:"Flora 2", date:"2026-09-18", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3646, clientId:20, clientName:"Flora 2", date:"2026-09-21", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3647, clientId:20, clientName:"Flora 2", date:"2026-09-23", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3648, clientId:20, clientName:"Flora 2", date:"2026-09-25", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3649, clientId:20, clientName:"Flora 2", date:"2026-09-28", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  {id:3650, clientId:20, clientName:"Flora 2", date:"2026-09-30", time:"14:00", note:"Corso collettivo", stato:"programmata", tariffa:15},
  // Maurizio — giugno/settembre 2026
  {id:3653, clientId:21, clientName:"Maurizio", date:"2026-06-17", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3654, clientId:21, clientName:"Maurizio", date:"2026-06-24", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3655, clientId:21, clientName:"Maurizio", date:"2026-07-01", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3656, clientId:21, clientName:"Maurizio", date:"2026-07-08", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3657, clientId:21, clientName:"Maurizio", date:"2026-07-15", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3658, clientId:21, clientName:"Maurizio", date:"2026-07-22", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3659, clientId:21, clientName:"Maurizio", date:"2026-07-29", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3660, clientId:21, clientName:"Maurizio", date:"2026-08-05", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3661, clientId:21, clientName:"Maurizio", date:"2026-08-12", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3662, clientId:21, clientName:"Maurizio", date:"2026-08-19", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3663, clientId:21, clientName:"Maurizio", date:"2026-08-26", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3664, clientId:21, clientName:"Maurizio", date:"2026-09-02", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3665, clientId:21, clientName:"Maurizio", date:"2026-09-09", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3666, clientId:21, clientName:"Maurizio", date:"2026-09-16", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3667, clientId:21, clientName:"Maurizio", date:"2026-09-23", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  {id:3668, clientId:21, clientName:"Maurizio", date:"2026-09-30", time:"16:00", note:"Coaching PNL", stato:"programmata", tariffa:60},
  // Carlo Villani — giugno/settembre 2026
  {id:3673, clientId:22, clientName:"Carlo Villani", date:"2026-06-16", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3674, clientId:22, clientName:"Carlo Villani", date:"2026-06-18", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3675, clientId:22, clientName:"Carlo Villani", date:"2026-06-23", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3676, clientId:22, clientName:"Carlo Villani", date:"2026-06-25", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3677, clientId:22, clientName:"Carlo Villani", date:"2026-06-30", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3678, clientId:22, clientName:"Carlo Villani", date:"2026-07-02", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3679, clientId:22, clientName:"Carlo Villani", date:"2026-07-07", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3680, clientId:22, clientName:"Carlo Villani", date:"2026-07-09", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3681, clientId:22, clientName:"Carlo Villani", date:"2026-07-14", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3682, clientId:22, clientName:"Carlo Villani", date:"2026-07-16", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3683, clientId:22, clientName:"Carlo Villani", date:"2026-07-21", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3684, clientId:22, clientName:"Carlo Villani", date:"2026-07-23", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3685, clientId:22, clientName:"Carlo Villani", date:"2026-07-28", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3686, clientId:22, clientName:"Carlo Villani", date:"2026-07-30", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3687, clientId:22, clientName:"Carlo Villani", date:"2026-08-04", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3688, clientId:22, clientName:"Carlo Villani", date:"2026-08-06", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3689, clientId:22, clientName:"Carlo Villani", date:"2026-08-11", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3690, clientId:22, clientName:"Carlo Villani", date:"2026-08-13", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3691, clientId:22, clientName:"Carlo Villani", date:"2026-08-18", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3692, clientId:22, clientName:"Carlo Villani", date:"2026-08-20", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3693, clientId:22, clientName:"Carlo Villani", date:"2026-08-25", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3694, clientId:22, clientName:"Carlo Villani", date:"2026-08-27", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3695, clientId:22, clientName:"Carlo Villani", date:"2026-09-01", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3696, clientId:22, clientName:"Carlo Villani", date:"2026-09-03", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3697, clientId:22, clientName:"Carlo Villani", date:"2026-09-08", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3698, clientId:22, clientName:"Carlo Villani", date:"2026-09-10", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3699, clientId:22, clientName:"Carlo Villani", date:"2026-09-15", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3700, clientId:22, clientName:"Carlo Villani", date:"2026-09-17", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3701, clientId:22, clientName:"Carlo Villani", date:"2026-09-22", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3702, clientId:22, clientName:"Carlo Villani", date:"2026-09-24", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  {id:3703, clientId:22, clientName:"Carlo Villani", date:"2026-09-29", time:"15:15", note:"Sessione", stato:"programmata", tariffa:25},
  // Ilaria Treccani — giugno/settembre 2026
  {id:3705, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-04", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3707, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-11", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3708, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-16", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3709, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-18", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3710, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-23", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3711, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-25", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3712, clientId:26, clientName:"Ilaria Treccani", date:"2026-06-30", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3713, clientId:26, clientName:"Ilaria Treccani", date:"2026-07-02", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3714, clientId:26, clientName:"Ilaria Treccani", date:"2026-07-07", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3715, clientId:26, clientName:"Ilaria Treccani", date:"2026-07-09", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3716, clientId:26, clientName:"Ilaria Treccani", date:"2026-07-14", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3717, clientId:26, clientName:"Ilaria Treccani", date:"2026-07-16", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3718, clientId:26, clientName:"Ilaria Treccani", date:"2026-07-21", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3719, clientId:26, clientName:"Ilaria Treccani", date:"2026-07-23", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3720, clientId:26, clientName:"Ilaria Treccani", date:"2026-07-28", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3721, clientId:26, clientName:"Ilaria Treccani", date:"2026-07-30", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3722, clientId:26, clientName:"Ilaria Treccani", date:"2026-08-04", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3723, clientId:26, clientName:"Ilaria Treccani", date:"2026-08-06", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3724, clientId:26, clientName:"Ilaria Treccani", date:"2026-08-11", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3725, clientId:26, clientName:"Ilaria Treccani", date:"2026-08-13", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3726, clientId:26, clientName:"Ilaria Treccani", date:"2026-08-18", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3727, clientId:26, clientName:"Ilaria Treccani", date:"2026-08-20", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3728, clientId:26, clientName:"Ilaria Treccani", date:"2026-08-25", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3729, clientId:26, clientName:"Ilaria Treccani", date:"2026-08-27", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3730, clientId:26, clientName:"Ilaria Treccani", date:"2026-09-01", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3731, clientId:26, clientName:"Ilaria Treccani", date:"2026-09-03", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3732, clientId:26, clientName:"Ilaria Treccani", date:"2026-09-08", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3733, clientId:26, clientName:"Ilaria Treccani", date:"2026-09-10", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3734, clientId:26, clientName:"Ilaria Treccani", date:"2026-09-15", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3735, clientId:26, clientName:"Ilaria Treccani", date:"2026-09-17", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3736, clientId:26, clientName:"Ilaria Treccani", date:"2026-09-22", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3737, clientId:26, clientName:"Ilaria Treccani", date:"2026-09-24", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  {id:3738, clientId:26, clientName:"Ilaria Treccani", date:"2026-09-29", time:"15:30", note:"Sessione", stato:"programmata", tariffa:15},
  // Sabato 17:00 — Luigi + Michele + Battista · Spalle + Core
  {id:4000, clientId:5, clientName:"Luigi Martinelli", date:"2026-05-30", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4001, clientId:6, clientName:"Michele Bortolotti", date:"2026-05-30", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4002, clientId:24, clientName:"Battista Bellini", date:"2026-05-30", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4003, clientId:5, clientName:"Luigi Martinelli", date:"2026-06-06", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4004, clientId:6, clientName:"Michele Bortolotti", date:"2026-06-06", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4005, clientId:24, clientName:"Battista Bellini", date:"2026-06-06", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4006, clientId:5, clientName:"Luigi Martinelli", date:"2026-06-13", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4007, clientId:6, clientName:"Michele Bortolotti", date:"2026-06-13", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4008, clientId:24, clientName:"Battista Bellini", date:"2026-06-13", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4009, clientId:5, clientName:"Luigi Martinelli", date:"2026-06-20", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4010, clientId:6, clientName:"Michele Bortolotti", date:"2026-06-20", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4011, clientId:24, clientName:"Battista Bellini", date:"2026-06-20", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4012, clientId:5, clientName:"Luigi Martinelli", date:"2026-06-27", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4013, clientId:6, clientName:"Michele Bortolotti", date:"2026-06-27", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4014, clientId:24, clientName:"Battista Bellini", date:"2026-06-27", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4015, clientId:5, clientName:"Luigi Martinelli", date:"2026-07-04", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4016, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-04", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4017, clientId:24, clientName:"Battista Bellini", date:"2026-07-04", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4018, clientId:5, clientName:"Luigi Martinelli", date:"2026-07-11", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4019, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-11", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4020, clientId:24, clientName:"Battista Bellini", date:"2026-07-11", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4021, clientId:5, clientName:"Luigi Martinelli", date:"2026-07-18", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4022, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-18", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4023, clientId:24, clientName:"Battista Bellini", date:"2026-07-18", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4024, clientId:5, clientName:"Luigi Martinelli", date:"2026-07-25", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4025, clientId:6, clientName:"Michele Bortolotti", date:"2026-07-25", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4026, clientId:24, clientName:"Battista Bellini", date:"2026-07-25", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4027, clientId:5, clientName:"Luigi Martinelli", date:"2026-08-01", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4028, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-01", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4029, clientId:24, clientName:"Battista Bellini", date:"2026-08-01", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4030, clientId:5, clientName:"Luigi Martinelli", date:"2026-08-08", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4031, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-08", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4032, clientId:24, clientName:"Battista Bellini", date:"2026-08-08", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4033, clientId:5, clientName:"Luigi Martinelli", date:"2026-08-15", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4034, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-15", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4035, clientId:24, clientName:"Battista Bellini", date:"2026-08-15", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4036, clientId:5, clientName:"Luigi Martinelli", date:"2026-08-22", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4037, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-22", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4038, clientId:24, clientName:"Battista Bellini", date:"2026-08-22", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4039, clientId:5, clientName:"Luigi Martinelli", date:"2026-08-29", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4040, clientId:6, clientName:"Michele Bortolotti", date:"2026-08-29", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4041, clientId:24, clientName:"Battista Bellini", date:"2026-08-29", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4042, clientId:5, clientName:"Luigi Martinelli", date:"2026-09-05", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4043, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-05", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4044, clientId:24, clientName:"Battista Bellini", date:"2026-09-05", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4045, clientId:5, clientName:"Luigi Martinelli", date:"2026-09-12", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4046, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-12", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4047, clientId:24, clientName:"Battista Bellini", date:"2026-09-12", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4048, clientId:5, clientName:"Luigi Martinelli", date:"2026-09-19", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4049, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-19", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4050, clientId:24, clientName:"Battista Bellini", date:"2026-09-19", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4051, clientId:5, clientName:"Luigi Martinelli", date:"2026-09-26", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4052, clientId:6, clientName:"Michele Bortolotti", date:"2026-09-26", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},
  {id:4053, clientId:24, clientName:"Battista Bellini", date:"2026-09-26", time:"17:00", note:"Scheda C · Spalle + Core", stato:"programmata", tariffa:0},

  // Andrea Cesari — Lun 18:45 · Gio 18:45 · Sab 17:00
  {id:4500, clientId:27, clientName:"Andrea Cesari", date:"2026-05-28", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4501, clientId:27, clientName:"Andrea Cesari", date:"2026-05-30", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4502, clientId:27, clientName:"Andrea Cesari", date:"2026-06-01", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4503, clientId:27, clientName:"Andrea Cesari", date:"2026-06-04", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4504, clientId:27, clientName:"Andrea Cesari", date:"2026-06-06", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4505, clientId:27, clientName:"Andrea Cesari", date:"2026-06-08", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4506, clientId:27, clientName:"Andrea Cesari", date:"2026-06-11", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4507, clientId:27, clientName:"Andrea Cesari", date:"2026-06-13", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4508, clientId:27, clientName:"Andrea Cesari", date:"2026-06-15", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4509, clientId:27, clientName:"Andrea Cesari", date:"2026-06-18", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4510, clientId:27, clientName:"Andrea Cesari", date:"2026-06-20", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4511, clientId:27, clientName:"Andrea Cesari", date:"2026-06-22", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4512, clientId:27, clientName:"Andrea Cesari", date:"2026-06-25", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4513, clientId:27, clientName:"Andrea Cesari", date:"2026-06-27", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4514, clientId:27, clientName:"Andrea Cesari", date:"2026-06-29", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4515, clientId:27, clientName:"Andrea Cesari", date:"2026-07-02", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4516, clientId:27, clientName:"Andrea Cesari", date:"2026-07-04", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4517, clientId:27, clientName:"Andrea Cesari", date:"2026-07-06", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4518, clientId:27, clientName:"Andrea Cesari", date:"2026-07-09", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4519, clientId:27, clientName:"Andrea Cesari", date:"2026-07-11", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4520, clientId:27, clientName:"Andrea Cesari", date:"2026-07-13", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4521, clientId:27, clientName:"Andrea Cesari", date:"2026-07-16", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4522, clientId:27, clientName:"Andrea Cesari", date:"2026-07-18", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4523, clientId:27, clientName:"Andrea Cesari", date:"2026-07-20", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4524, clientId:27, clientName:"Andrea Cesari", date:"2026-07-23", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4525, clientId:27, clientName:"Andrea Cesari", date:"2026-07-25", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4526, clientId:27, clientName:"Andrea Cesari", date:"2026-07-27", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4527, clientId:27, clientName:"Andrea Cesari", date:"2026-07-30", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4528, clientId:27, clientName:"Andrea Cesari", date:"2026-08-01", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4529, clientId:27, clientName:"Andrea Cesari", date:"2026-08-03", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4530, clientId:27, clientName:"Andrea Cesari", date:"2026-08-06", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4531, clientId:27, clientName:"Andrea Cesari", date:"2026-08-08", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4532, clientId:27, clientName:"Andrea Cesari", date:"2026-08-10", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4533, clientId:27, clientName:"Andrea Cesari", date:"2026-08-13", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4534, clientId:27, clientName:"Andrea Cesari", date:"2026-08-15", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4535, clientId:27, clientName:"Andrea Cesari", date:"2026-08-17", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4536, clientId:27, clientName:"Andrea Cesari", date:"2026-08-20", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4537, clientId:27, clientName:"Andrea Cesari", date:"2026-08-22", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4538, clientId:27, clientName:"Andrea Cesari", date:"2026-08-24", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4539, clientId:27, clientName:"Andrea Cesari", date:"2026-08-27", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4540, clientId:27, clientName:"Andrea Cesari", date:"2026-08-29", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4541, clientId:27, clientName:"Andrea Cesari", date:"2026-08-31", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4542, clientId:27, clientName:"Andrea Cesari", date:"2026-09-03", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4543, clientId:27, clientName:"Andrea Cesari", date:"2026-09-05", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4544, clientId:27, clientName:"Andrea Cesari", date:"2026-09-07", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4545, clientId:27, clientName:"Andrea Cesari", date:"2026-09-10", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4546, clientId:27, clientName:"Andrea Cesari", date:"2026-09-12", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4547, clientId:27, clientName:"Andrea Cesari", date:"2026-09-14", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4548, clientId:27, clientName:"Andrea Cesari", date:"2026-09-17", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4549, clientId:27, clientName:"Andrea Cesari", date:"2026-09-19", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4550, clientId:27, clientName:"Andrea Cesari", date:"2026-09-21", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
  {id:4551, clientId:27, clientName:"Andrea Cesari", date:"2026-09-24", time:"18:45", note:"Scheda B · Upper Pull", stato:"programmata", tariffa:0},
  {id:4552, clientId:27, clientName:"Andrea Cesari", date:"2026-09-26", time:"17:00", note:"Scheda C · Lower", stato:"programmata", tariffa:0},
  {id:4553, clientId:27, clientName:"Andrea Cesari", date:"2026-09-28", time:"18:45", note:"Scheda A · Upper Push", stato:"programmata", tariffa:0},
];

const mockSchedule = [];

const mockPrograms = [
  { id:5, name:"Metodo Performance — Elite", client:"Luigi Martinelli", clientId:5, weeks:12, exercises:6, level:"Elite", color:"#E8FF47", workout:[

    {name:"PANCA PIANA · FORZA + VOLUME", sets:0, reps:"—", rest:"—", note:"Rec. 2 min tra tutte le serie"},

    {name:"Panca Piana",
      sets:7, reps:"varie", rest:"120s", note:"Avvic. 2×10@60 + 2×8@70 → Forza 3×6@80 → Volume 1×10@60",
      warmup:[
        {sets:"1",kg:"60",reps:"10",rest:"120s"},
        {sets:"1",kg:"60",reps:"10",rest:"120s"},
        {sets:"1",kg:"70",reps:"8", rest:"120s"},
        {sets:"1",kg:"70",reps:"8", rest:"120s"},
      ],
      forza:[
        {sets:"1",kg:"80",reps:"6",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"80",reps:"6",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"80",reps:"6",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"60",reps:"10",rest:"120s",tipo:"volume"},
      ]
    },

    {name:"CIRCUITO PARTE ALTA · 3 GIRI", sets:0, reps:"—", rest:"—", note:"Rec. 60s tra gli esercizi · 60s tra i giri"},

    {name:"Lat Machine",           sets:3, reps:"8",  rest:"60s", note:"65kg · 3 giri", superserie:"SS-A",
      forza:[{sets:"1",kg:"65",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"65",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"65",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"Panca Inclinata Manubri",sets:3, reps:"10", rest:"60s", note:"17.5kg per manubrio · 35kg totali", superserie:"SS-A",
      forza:[{sets:"1",kg:"17.5+17.5",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"17.5+17.5",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"17.5+17.5",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Pulley Basso",          sets:3, reps:"10", rest:"60s", note:"55kg · cavo basso", superserie:"SS-A",
      forza:[{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Butterfly (Chest Fly)",  sets:3, reps:"10", rest:"60s", note:"55kg · contrazione petto", superserie:"SS-A",
      forza:[{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"}]},

  ]},
  { id:6, name:"Scheda B · Gambe + Braccia", client:"Luigi Martinelli", clientId:5, weeks:12, exercises:7, level:"Elite", color:"#A8E6CF", workout:[

    {name:"SCHEDA B · GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 90s tra le serie"},

    {name:"Stacco da Terra",
      sets:3, reps:"8", rest:"90s", note:"Carico pesante · esecuzione controllata",
      warmup:[{sets:"1",kg:"40",reps:"10",rest:"60s"},{sets:"1",kg:"55",reps:"6",rest:"60s"}],
      forza:[
        {sets:"1",kg:"70",reps:"8",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"70",reps:"8",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"70",reps:"8",rest:"90s",tipo:"forza"},
      ]
    },

    {name:"Affondi Alternati",
      sets:3, reps:"20 (10/gamba)", rest:"90s", note:"35kg bilanciere · alternato · 10 rip per gamba",
      forza:[
        {sets:"1",kg:"35",reps:"20 alt.",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"35",reps:"20 alt.",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"35",reps:"20 alt.",rest:"90s",tipo:"forza"},
      ]
    },

    {name:"Bulgarian Split Squat",
      sets:3, reps:"8/gamba", rest:"90s", note:"30kg bilanciere · piede posteriore su panca",
      forza:[
        {sets:"1",kg:"30",reps:"8/gamba",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"30",reps:"8/gamba",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"30",reps:"8/gamba",rest:"90s",tipo:"forza"},
      ]
    },

    {name:"CIRCUITO BRACCIA · BICIPITE + TRICIPITE", sets:0, reps:"—", rest:"—", note:"Rec. 60s tra tutte le serie braccia"},

    {name:"Curl Classico con Bilanciere",
      sets:3, reps:"10", rest:"60s", note:"30kg bilanciere · concentrarsi sulla contrazione",
      forza:[
        {sets:"1",kg:"30",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"30",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"30",reps:"10",rest:"60s",tipo:"forza"},
      ]
    },

    {name:"Curl con Manubri",
      sets:3, reps:"10", rest:"60s", note:"15kg manubrio · alternato o simultaneo",
      forza:[
        {sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"},
      ]
    },

    {name:"Tricep Pushdown al Cavo",
      sets:3, reps:"10", rest:"60s", note:"25kg · presa prona · gomiti fissi ai fianchi",
      forza:[
        {sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"},
      ]
    },

    {name:"Curl al Cavo",
      sets:3, reps:"10", rest:"60s", note:"25kg · presa supina · movimento controllato",
      forza:[
        {sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"},
      ]
    },

    {name:"Dip alle Parallele",
      sets:3, reps:"10", rest:"60s", note:"Corpo libero · busto verticale per tricipiti",
      forza:[
        {sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},
      ]
    },

  ]},

  // ── MICHELE BORTOLOTTI ────────────────────────────────────────────────────
  { id:7, name:"Metodo Performance — Scheda A", client:"Michele Bortolotti", clientId:6, weeks:12, exercises:6, level:"Intermedio", color:"#E8FF47", workout:[

    {name:"PANCA PIANA · FORZA + VOLUME", sets:0, reps:"—", rest:"—", note:"Rec. 2 min tra tutte le serie"},

    {name:"Panca Piana",
      sets:7, reps:"varie", rest:"120s", note:"Avvic. 2×10@60 + 2×8@70 → Forza 3×6@80 → Volume 1×10@60",
      warmup:[
        {sets:"1",kg:"60",reps:"10",rest:"120s"},
        {sets:"1",kg:"60",reps:"10",rest:"120s"},
        {sets:"1",kg:"70",reps:"8", rest:"120s"},
        {sets:"1",kg:"70",reps:"8", rest:"120s"},
      ],
      forza:[
        {sets:"1",kg:"80",reps:"6",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"80",reps:"6",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"80",reps:"6",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"60",reps:"10",rest:"120s",tipo:"volume"},
      ]
    },

    {name:"CIRCUITO PARTE ALTA · 3 GIRI", sets:0, reps:"—", rest:"—", note:"Rec. 60s tra gli esercizi · 60s tra i giri"},

    {name:"Lat Machine",            sets:3, reps:"8",  rest:"60s", note:"65kg · 3 giri", superserie:"SS-A",
      forza:[{sets:"1",kg:"65",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"65",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"65",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"Panca Inclinata Manubri", sets:3, reps:"10", rest:"60s", note:"17.5kg per manubrio · 35kg totali", superserie:"SS-A",
      forza:[{sets:"1",kg:"17.5+17.5",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"17.5+17.5",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"17.5+17.5",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Pulley Basso",           sets:3, reps:"10", rest:"60s", note:"55kg · cavo basso", superserie:"SS-A",
      forza:[{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Butterfly (Chest Fly)",   sets:3, reps:"10", rest:"60s", note:"55kg · contrazione petto", superserie:"SS-A",
      forza:[{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"55",reps:"10",rest:"60s",tipo:"forza"}]},

  ]},

  { id:8, name:"Scheda B · Gambe + Braccia", client:"Michele Bortolotti", clientId:6, weeks:12, exercises:7, level:"Intermedio", color:"#A8E6CF", workout:[
    {name:"SCHEDA B · GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 90s tra le serie"},
    {name:"Stacco da Terra",         sets:3, reps:"8",  rest:"90s", note:"Carico progressivo", warmup:[{sets:"1",kg:"30",reps:"10",rest:"60s"},{sets:"1",kg:"45",reps:"6",rest:"60s"}], forza:[{sets:"1",kg:"60",reps:"8",rest:"90s",tipo:"forza"},{sets:"1",kg:"60",reps:"8",rest:"90s",tipo:"forza"},{sets:"1",kg:"60",reps:"8",rest:"90s",tipo:"forza"}]},
    {name:"Affondi Alternati",       sets:3, reps:"20 alt.", rest:"90s", note:"30kg · 10 rip per gamba", forza:[{sets:"1",kg:"30",reps:"20 alt.",rest:"90s",tipo:"forza"},{sets:"1",kg:"30",reps:"20 alt.",rest:"90s",tipo:"forza"},{sets:"1",kg:"30",reps:"20 alt.",rest:"90s",tipo:"forza"}]},
    {name:"Bulgarian Split Squat",   sets:3, reps:"8/gamba", rest:"90s", note:"25kg · piede su panca", forza:[{sets:"1",kg:"25",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"25",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"25",reps:"8/gamba",rest:"90s",tipo:"forza"}]},
    {name:"CIRCUITO BRACCIA · BICIPITE + TRICIPITE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Curl Classico Bilanciere",sets:3, reps:"10", rest:"60s", note:"25kg bilanciere",              forza:[{sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Curl con Manubri",        sets:3, reps:"10", rest:"60s", note:"12kg manubrio",                forza:[{sets:"1",kg:"12",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"12",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"12",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Tricep Pushdown al Cavo", sets:3, reps:"10", rest:"60s", note:"20kg · gomiti fissi",          forza:[{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Curl al Cavo",            sets:3, reps:"10", rest:"60s", note:"20kg",                         forza:[{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Dip alle Parallele",      sets:3, reps:"10", rest:"60s", note:"Corpo libero",                 forza:[{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"}]},
  ]},

  { id:9, name:"Total Body", client:"Gianfranco Mingardi", clientId:7, weeks:12, exercises:8, level:"Principiante", color:"#74B9FF", workout:[

    {name:"DORSALE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},

    {name:"Lat Machine",
      sets:4, reps:"varie", rest:"60s", note:"Avvic. 2 serie → 3 serie di forza · 45kg · 6 rip",
      warmup:[{sets:"1",kg:"25",reps:"10",rest:"60s"},{sets:"1",kg:"25",reps:"10",rest:"60s"}],
      forza:[{sets:"1",kg:"35",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"35",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"35",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"45",reps:"6",rest:"60s",tipo:"forza"}]
    },

    {name:"Rematore con Manubri",
      sets:3, reps:"10", rest:"60s", note:"6kg per manubrio · 12kg totali · bilaterale",
      forza:[{sets:"1",kg:"6+6",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"10",rest:"60s",tipo:"forza"}]
    },

    {name:"EQUILIBRIO + ALLUNGAMENTO FLESSORE", sets:0, reps:"—", rest:"—", note:"Esercizi posturali · 5-8 minuti"},

    {name:"GAMBE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},

    {name:"Affondi con Aiuto",
      sets:3, reps:"16 (8/gamba)", rest:"60s", note:"Con supporto · alternato · 8 rip per gamba · controllo posturale",
      forza:[{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"}]
    },

    {name:"Allungamento Polpacci",
      sets:2, reps:"30s/gamba", rest:"—", note:"Stretching statico · appoggio al muro · 30 secondi per gamba",
      forza:[{sets:"1",kg:"—",reps:"30s/g",rest:"—",tipo:"volume"},{sets:"1",kg:"—",reps:"30s/g",rest:"—",tipo:"volume"}]
    },

    {name:"EQUILIBRIO + ALLUNGAMENTO", sets:0, reps:"—", rest:"—", note:"Ripetere esercizi posturali · 5 minuti"},

    {name:"BRACCIA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},

    {name:"Curl Bicipiti con Manubri",
      sets:3, reps:"10", rest:"60s", note:"5kg per braccio · alternato o simultaneo",
      forza:[{sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"}]
    },

    {name:"Alzate Laterali",
      sets:3, reps:"10", rest:"60s", note:"4kg · busto eretto · movimento controllato",
      forza:[{sets:"1",kg:"4",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"4",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"4",reps:"10",rest:"60s",tipo:"forza"}]
    },

    {name:"Leg Extension Monogamba",
      sets:3, reps:"10", rest:"60s", note:"15kg · 10 rip per gamba · alternare",
      forza:[{sets:"1",kg:"15",reps:"10/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"10/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"10/gamba",rest:"60s",tipo:"forza"}]
    },

  ]},

  { id:10, name:"Scheda Alice", client:"Alice Festa", clientId:8, weeks:12, exercises:7, level:"Intermedio", color:"#FF9F43", workout:[
    {name:"GAMBE · SQUAT + STACCO", sets:0, reps:"—", rest:"—", note:"Rec. 90s"},
    {name:"Squat",
      sets:4, reps:"varie", rest:"90s", note:"Avvic. 2×10@40kg → Forza 2×10@50kg + 2×6@60kg",
      warmup:[
        {sets:"1",kg:"40",reps:"10",rest:"90s"},
        {sets:"1",kg:"40",reps:"10",rest:"90s"},
      ],
      forza:[
        {sets:"1",kg:"50",reps:"10",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"50",reps:"10",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"60",reps:"6", rest:"90s",tipo:"forza"},
        {sets:"1",kg:"60",reps:"6", rest:"90s",tipo:"forza"},
      ]
    },
    {name:"Stacco da Terra",
      sets:4, reps:"10", rest:"90s", note:"4 serie forza @50kg · rec. 90s",
      forza:[{sets:"1",kg:"50",reps:"10",rest:"90s",tipo:"forza"},{sets:"1",kg:"50",reps:"10",rest:"90s",tipo:"forza"},{sets:"1",kg:"50",reps:"10",rest:"90s",tipo:"forza"},{sets:"1",kg:"50",reps:"10",rest:"90s",tipo:"forza"}]
    },
    {name:"GAMBE · VOLUME", sets:0, reps:"—", rest:"—", note:"Rec. 90s"},
    {name:"Hip Thrust",
      sets:4, reps:"10", rest:"90s", note:"50kg · pausa in contrazione",
      forza:[{sets:"1",kg:"50",reps:"10",rest:"90s",tipo:"forza"},{sets:"1",kg:"50",reps:"10",rest:"90s",tipo:"forza"},{sets:"1",kg:"50",reps:"10",rest:"90s",tipo:"forza"},{sets:"1",kg:"50",reps:"10",rest:"90s",tipo:"forza"}]
    },
    {name:"DORSO · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 90s"},
    {name:"Lat Machine",
      sets:6, reps:"3", rest:"90s", note:"Avvic. 2×10@30kg → Forza 6×3@40kg",
      warmup:[{sets:"1",kg:"30",reps:"10",rest:"90s"},{sets:"1",kg:"30",reps:"10",rest:"90s"}],
      forza:[{sets:"1",kg:"40",reps:"3",rest:"90s",tipo:"forza"},{sets:"1",kg:"40",reps:"3",rest:"90s",tipo:"forza"},{sets:"1",kg:"40",reps:"3",rest:"90s",tipo:"forza"},{sets:"1",kg:"40",reps:"3",rest:"90s",tipo:"forza"},{sets:"1",kg:"40",reps:"3",rest:"90s",tipo:"forza"},{sets:"1",kg:"40",reps:"3",rest:"90s",tipo:"forza"}]
    },
    {name:"Rematore con Manubri",
      sets:3, reps:"10", rest:"90s", note:"15kg per manubrio · 30kg totali",
      forza:[{sets:"1",kg:"15+15",reps:"10",rest:"90s",tipo:"forza"},{sets:"1",kg:"15+15",reps:"10",rest:"90s",tipo:"forza"},{sets:"1",kg:"15+15",reps:"10",rest:"90s",tipo:"forza"}]
    },
    {name:"BRACCIA · SUPERSERIE", sets:0, reps:"—", rest:"—", note:"Rec. 40s"},
    {name:"Curl Bicipiti Alternato",
      sets:3, reps:"10/braccio", rest:"40s", note:"8kg manubrio · alternato · superserie con Dip",
      forza:[{sets:"1",kg:"8",reps:"10/br",rest:"40s",tipo:"forza"},{sets:"1",kg:"8",reps:"10/br",rest:"40s",tipo:"forza"},{sets:"1",kg:"8",reps:"10/br",rest:"40s",tipo:"forza"}]
    },
    {name:"Dip Corpo Libero",
      sets:3, reps:"10", rest:"40s", note:"Superserie con Curl Bicipiti",
      forza:[{sets:"1",kg:"corpo lib.",reps:"10",rest:"40s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"40s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"40s",tipo:"forza"}]
    },
  ]},

  { id:25, name:"Scheda Mercoledì · Gambe + Circuito", client:"Alice Festa", clientId:8, weeks:12, exercises:8, level:"Intermedio", color:"#74B9FF", workout:[

    {name:"GAMBE · MONOPODALICO", sets:0, reps:"—", rest:"—", note:"Rec. 90s"},
    {name:"Affondi con Manubri",
      sets:4, reps:"8/gamba", rest:"90s", note:"10kg per manubrio · 20kg totali · monopodalico",
      forza:[{sets:"1",kg:"10+10",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"10+10",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"10+10",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"10+10",reps:"8/gamba",rest:"90s",tipo:"forza"}]
    },
    {name:"Bulgarian Split Squat",
      sets:4, reps:"8/gamba", rest:"90s", note:"8kg per manubrio · 16kg totali · piede su panca",
      forza:[{sets:"1",kg:"8+8",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"8+8",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"8+8",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"8+8",reps:"8/gamba",rest:"90s",tipo:"forza"}]
    },
    {name:"Salite sulla Box Monogamba",
      sets:3, reps:"8/gamba", rest:"90s", note:"6kg · 3 serie per gamba",
      forza:[{sets:"1",kg:"6",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"6",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"6",reps:"8/gamba",rest:"90s",tipo:"forza"}]
    },

    {name:"CIRCUITO · 3 GIRI", sets:0, reps:"—", rest:"—", note:"Rec. 30s tra gli esercizi"},
    {name:"TRX Row",
      sets:3, reps:"8", rest:"30s", note:"Corpo libero · contrazione scapole",
      forza:[{sets:"1",kg:"corpo lib.",reps:"8",rest:"30s",tipo:"volume"},{sets:"1",kg:"corpo lib.",reps:"8",rest:"30s",tipo:"volume"},{sets:"1",kg:"corpo lib.",reps:"8",rest:"30s",tipo:"volume"}]
    },
    {name:"Panca Inclinata con Manubri",
      sets:3, reps:"10", rest:"30s", note:"8kg per manubrio",
      forza:[{sets:"1",kg:"8+8",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"8+8",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"8+8",reps:"10",rest:"30s",tipo:"forza"}]
    },
    {name:"Alzate Laterali",
      sets:3, reps:"8", rest:"30s", note:"6kg per manubrio",
      forza:[{sets:"1",kg:"6+6",reps:"8",rest:"30s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"8",rest:"30s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"8",rest:"30s",tipo:"forza"}]
    },
    {name:"Curl Bicipiti con Manubri",
      sets:3, reps:"10", rest:"30s", note:"7.5kg per manubrio",
      forza:[{sets:"1",kg:"7.5+7.5",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"7.5+7.5",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"7.5+7.5",reps:"10",rest:"30s",tipo:"forza"}]
    },
    {name:"Dip Corpo Libero",
      sets:3, reps:"10", rest:"30s", note:"Corpo libero",
      forza:[{sets:"1",kg:"corpo lib.",reps:"10",rest:"30s",tipo:"volume"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"30s",tipo:"volume"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"30s",tipo:"volume"}]
    },
  ]},

  // ── FABIO MARTINELLI ─────────────────────────────────────────────────────────
  { id:11, name:"Scheda A · Parte Alta", client:"Fabio Martinelli", clientId:9, weeks:12, exercises:6, level:"Elite", color:"#E8FF47", workout:[

    {name:"PETTO · PANCA PIANA", sets:0, reps:"—", rest:"—", note:"Avvic. 90s · Forza 120s · Volume 120s"},

    {name:"Panca Piana",
      sets:6, reps:"varie", rest:"120s", note:"Avvic. 2×10@50 + 2×8@60 → Forza 2×6@70 + 1×3@76 → Volume 1×10@50",
      warmup:[
        {sets:"1",kg:"50",reps:"10",rest:"90s"},
        {sets:"1",kg:"50",reps:"10",rest:"90s"},
        {sets:"1",kg:"60",reps:"8", rest:"90s"},
        {sets:"1",kg:"60",reps:"8", rest:"90s"},
      ],
      forza:[
        {sets:"1",kg:"70",reps:"6",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"70",reps:"6",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"76",reps:"3",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"50",reps:"10",rest:"120s",tipo:"volume"},
      ]
    },

    {name:"DORSO · LAT MACHINE", sets:0, reps:"—", rest:"—", note:"Avvic. 90s · Forza 120s"},

    {name:"Lat Machine",
      sets:4, reps:"varie", rest:"120s", note:"Avvic. 2×10@60 + 2×8@65 → Forza 3×10@60 · superserie con Panca Inclinata", superserie:"SS-A",
      warmup:[
        {sets:"1",kg:"60",reps:"10",rest:"90s"},
        {sets:"1",kg:"60",reps:"10",rest:"90s"},
        {sets:"1",kg:"65",reps:"8", rest:"90s"},
        {sets:"1",kg:"65",reps:"8", rest:"90s"},
      ],
      forza:[
        {sets:"1",kg:"60",reps:"10",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"60",reps:"10",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"60",reps:"10",rest:"120s",tipo:"forza"},
      ]
    },

    {name:"PETTO · PANCA INCLINATA", sets:0, reps:"—", rest:"—", note:"Avvic. 90s · Forza 120s"},

    {name:"Panca Inclinata con Manubri",
      sets:4, reps:"10", rest:"120s", note:"Avvic. 1×10@15+15kg → Forza 3×10@17.5+17.5kg · superserie con Lat Machine", superserie:"SS-A",
      warmup:[
        {sets:"1",kg:"15+15",reps:"10",rest:"90s"},
      ],
      forza:[
        {sets:"1",kg:"17.5+17.5",reps:"10",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"17.5+17.5",reps:"10",rest:"120s",tipo:"forza"},
        {sets:"1",kg:"17.5+17.5",reps:"10",rest:"120s",tipo:"forza"},
      ]
    },

    {name:"DORSO · REMATORE", sets:0, reps:"—", rest:"—", note:"Rec. 90s"},

    {name:"Rematore con Manubri",
      sets:4, reps:"10", rest:"90s", note:"17.5kg per manubrio · 35kg totali · superserie con Push Up", superserie:"SS-B",
      forza:[
        {sets:"1",kg:"17.5+17.5",reps:"10",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"17.5+17.5",reps:"10",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"17.5+17.5",reps:"10",rest:"90s",tipo:"forza"},
        {sets:"1",kg:"17.5+17.5",reps:"10",rest:"90s",tipo:"forza"},
      ]
    },

    {name:"PETTO · VOLUME FINALE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},

    {name:"Push Up",
      sets:3, reps:"10", rest:"60s", note:"Corpo libero · esecuzione controllata · superserie con Rematore", superserie:"SS-B",
      forza:[
        {sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"},
        {sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"},
        {sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"},
      ]
    },

  ]},

  { id:14, name:"Scheda Gambe + Braccia", client:"Fabio Martinelli", clientId:9, weeks:12, exercises:8, level:"Elite", color:"#C9B1FF", workout:[

    {name:"GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 90s tra le serie"},

    {name:"Squat con Bilanciere",
      sets:3, reps:"8", rest:"90s", note:"Avvic. 1×10@40kg → Forza 3×8@50kg",
      warmup:[{sets:"1",kg:"40",reps:"10",rest:"90s"}],
      forza:[{sets:"1",kg:"50",reps:"8",rest:"90s",tipo:"forza"},{sets:"1",kg:"50",reps:"8",rest:"90s",tipo:"forza"},{sets:"1",kg:"50",reps:"8",rest:"90s",tipo:"forza"}]
    },

    {name:"Affondi con Manubri",
      sets:3, reps:"16 alt. (8/gamba)", rest:"90s", note:"12kg totali · alternato",
      forza:[{sets:"1",kg:"12",reps:"16 alt.",rest:"90s",tipo:"forza"},{sets:"1",kg:"12",reps:"16 alt.",rest:"90s",tipo:"forza"},{sets:"1",kg:"12",reps:"16 alt.",rest:"90s",tipo:"forza"}]
    },

    {name:"Leg Extension",
      sets:3, reps:"8", rest:"60s", note:"Avvic. 1×10@30kg → Forza 3×8@35kg",
      warmup:[{sets:"1",kg:"30",reps:"10",rest:"60s"}],
      forza:[{sets:"1",kg:"35",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"35",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"35",reps:"8",rest:"60s",tipo:"forza"}]
    },

    {name:"CIRCUITO DORSO + SPALLE · 3 GIRI", sets:0, reps:"—", rest:"—", note:"Rec. 60s tra gli esercizi"},

    {name:"Pulley",
      sets:3, reps:"10", rest:"60s", note:"40kg · 3 giri",
      forza:[{sets:"1",kg:"40",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"40",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"40",reps:"10",rest:"60s",tipo:"forza"}]
    },

    {name:"Military Press",
      sets:3, reps:"8", rest:"60s", note:"30kg · 3 giri",
      forza:[{sets:"1",kg:"30",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"30",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"30",reps:"8",rest:"60s",tipo:"forza"}]
    },

    {name:"Alzate Laterali",
      sets:3, reps:"10", rest:"60s", note:"10kg per manubrio · 20kg totali · 3 giri",
      forza:[{sets:"1",kg:"10+10",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"10+10",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"10+10",reps:"10",rest:"60s",tipo:"forza"}]
    },

    {name:"BRACCIA", sets:0, reps:"—", rest:"—", note:"Rec. 60s tra le serie"},

    {name:"Curl Bicipiti con Manubri",
      sets:3, reps:"10", rest:"60s", note:"15kg per braccio",
      forza:[{sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"}]
    },

    {name:"Tricep Pushdown Cavo Monobraccio",
      sets:3, reps:"10", rest:"60s", note:"20kg · mono braccio · 10 rip per braccio",
      forza:[{sets:"1",kg:"20",reps:"10/br",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10/br",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10/br",rest:"60s",tipo:"forza"}]
    },

  ]},

  // ── LUIGI MARTINELLI · CORSA ─────────────────────────────────────────────────
  { id:28, name:"Programma Forza 12 Sett. · Push/Pull/Lower", client:"Luigi Martinelli", clientId:5, weeks:12, exercises:0, level:"Elite", color:"#E8FF47",
    tipo:"progressivo",
    onerm:{ panca:87, squat:93, stacco:93, curl:16, tricep:27 },
    fasi:[
      { nome:"ADATTAMENTO", settimane:[1,2,3], desc:"65-70% 1RM · 12-15 rip · reset sistema nervoso" },
      { nome:"IPERTROFIA",   settimane:[4,5,6], desc:"70-80% 1RM · 8-12 rip · crescita muscolare" },
      { nome:"SCARICO",      settimane:[7],     desc:"Recupero attivo · -20% carichi" },
      { nome:"FORZA",        settimane:[8,9,10],desc:"85-90% 1RM · 4-6 rip · converti massa in forza" },
      { nome:"SCARICO",      settimane:[11],    desc:"Secondo scarico · prepara il picco" },
      { nome:"TEST ELITE",   settimane:[12],    desc:"92% 1RM · verifica massimali · nuovo record" },
    ],
    settimane:[
      // ── SETTIMANA 1 · ADATTAMENTO ──────────────────────────────────────────────
      { num:1, fase:"ADATTAMENTO", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:4, rip:"12", kg:"55", rec:"60s", note:"ADATTAMENTO — reset sistema nervoso · tecnica perfetta · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"22.5",rips:"10",note:"40%"},{kg:"32.5",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:3, rip:"10", kg:"15+15", rec:"90s", note:"Petto superiore", avvic:[{kg:"757.5",rips:"10",note:"50%"}] },
          { nome:"Military Press", serie:3, rip:"10", kg:"22.5", rec:"90s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:3, rip:"15", kg:"8+8", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:3, rip:"15", kg:"17.5", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:3, rip:"15", kg:"16", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:4, rip:"12", kg:"50", rec:"60s", note:"ADATTAMENTO — reset sistema nervoso · tecnica perfetta · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:3, rip:"10", kg:"15+15", rec:"90s", note:"Dorso medio · scapole", avvic:[{kg:"757.5",rips:"10",note:"50%"}] },
          { nome:"Pulley Basso", serie:3, rip:"10", kg:"42", rec:"90s", note:"Dorso basso", avvic:[{kg:"20.0",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:3, rip:"15", kg:"10+10", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:3, rip:"15", kg:"10+10", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:4, rip:"12", kg:"60", rec:"60s", note:"ADATTAMENTO — reset sistema nervoso · tecnica perfetta · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:4, rip:"12", kg:"60", rec:"60s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:3, rip:"10", kg:"50", rec:"90s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:3, rip:"10", kg:"40", rec:"90s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:3, rip:"10", kg:"21+21", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:3, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 2 · ADATTAMENTO ──────────────────────────────────────────────
      { num:2, fase:"ADATTAMENTO", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:4, rip:"12", kg:"57.5", rec:"60s", note:"ADATTAMENTO — reset sistema nervoso · tecnica perfetta · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"22.5",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:3, rip:"10", kg:"15+15", rec:"90s", note:"Petto superiore", avvic:[{kg:"757.5",rips:"10",note:"50%"}] },
          { nome:"Military Press", serie:3, rip:"10", kg:"22.5", rec:"90s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:3, rip:"15", kg:"8+8", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:3, rip:"15", kg:"17.5", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:3, rip:"15", kg:"16", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:4, rip:"12", kg:"50", rec:"60s", note:"ADATTAMENTO — reset sistema nervoso · tecnica perfetta · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:3, rip:"10", kg:"15+15", rec:"90s", note:"Dorso medio · scapole", avvic:[{kg:"757.5",rips:"10",note:"50%"}] },
          { nome:"Pulley Basso", serie:3, rip:"10", kg:"42", rec:"90s", note:"Dorso basso", avvic:[{kg:"20.0",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:3, rip:"15", kg:"10+10", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:3, rip:"15", kg:"10+10", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:4, rip:"12", kg:"62.5", rec:"60s", note:"ADATTAMENTO — reset sistema nervoso · tecnica perfetta · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"37.5",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:4, rip:"12", kg:"62.5", rec:"60s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"37.5",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:3, rip:"10", kg:"52.5", rec:"90s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"32.5",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:3, rip:"10", kg:"42.5", rec:"90s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:3, rip:"10", kg:"22+22", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:3, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 3 · ADATTAMENTO ──────────────────────────────────────────────
      { num:3, fase:"ADATTAMENTO", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:4, rip:"12", kg:"57.5", rec:"60s", note:"ADATTAMENTO — reset sistema nervoso · tecnica perfetta · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"22.5",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:3, rip:"10", kg:"15+15", rec:"90s", note:"Petto superiore", avvic:[{kg:"757.5",rips:"10",note:"50%"}] },
          { nome:"Military Press", serie:3, rip:"10", kg:"25", rec:"90s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:3, rip:"15", kg:"9+9", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:3, rip:"15", kg:"17.5", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:3, rip:"15", kg:"18", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:4, rip:"12", kg:"52.5", rec:"60s", note:"ADATTAMENTO — reset sistema nervoso · tecnica perfetta · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"32.5",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:3, rip:"10", kg:"15+15", rec:"90s", note:"Dorso medio · scapole", avvic:[{kg:"757.5",rips:"10",note:"50%"}] },
          { nome:"Pulley Basso", serie:3, rip:"10", kg:"45", rec:"90s", note:"Dorso basso", avvic:[{kg:"22.5",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:3, rip:"15", kg:"10+10", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:3, rip:"15", kg:"10+10", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:4, rip:"12", kg:"65", rec:"60s", note:"ADATTAMENTO — reset sistema nervoso · tecnica perfetta · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:4, rip:"12", kg:"65", rec:"60s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:3, rip:"10", kg:"55", rec:"90s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"22.5",rips:"10",note:"40%"},{kg:"32.5",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:3, rip:"10", kg:"45", rec:"90s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:3, rip:"10", kg:"23+23", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:3, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 4 · IPERTROFIA ──────────────────────────────────────────────
      { num:4, fase:"IPERTROFIA", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:4, rip:"10", kg:"65", rec:"90s", note:"🟡 IPERTROFIA — zona crescita muscolare · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:4, rip:"10", kg:"15+15", rec:"90s", note:"Petto superiore", avvic:[{kg:"757.5",rips:"10",note:"50%"}] },
          { nome:"Military Press", serie:4, rip:"10", kg:"25", rec:"90s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:4, rip:"12", kg:"9+9", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:4, rip:"12", kg:"20", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:4, rip:"15", kg:"18", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:4, rip:"10", kg:"57.5", rec:"90s", note:"🟡 IPERTROFIA — zona crescita muscolare · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"22.5",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:4, rip:"10", kg:"15+15", rec:"90s", note:"Dorso medio · scapole", avvic:[{kg:"757.5",rips:"10",note:"50%"}] },
          { nome:"Pulley Basso", serie:4, rip:"10", kg:"49", rec:"90s", note:"Dorso basso", avvic:[{kg:"25.0",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:4, rip:"12", kg:"12.5+12.5", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:4, rip:"12", kg:"12.5+12.5", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:4, rip:"10", kg:"70", rec:"90s", note:"🟡 IPERTROFIA — zona crescita muscolare · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"27.5",rips:"10",note:"40%"},{kg:"42.5",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:4, rip:"10", kg:"70", rec:"90s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"27.5",rips:"10",note:"40%"},{kg:"42.5",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:4, rip:"10", kg:"60", rec:"90s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:4, rip:"10", kg:"55", rec:"90s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"22.5",rips:"10",note:"40%"},{kg:"32.5",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:4, rip:"12", kg:"24+24", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:4, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 5 · IPERTROFIA ──────────────────────────────────────────────
      { num:5, fase:"IPERTROFIA", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:5, rip:"8", kg:"65", rec:"90s", note:"🟡 IPERTROFIA — zona crescita muscolare · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:4, rip:"10", kg:"17.5+17.5", rec:"90s", note:"Petto superiore" },
          { nome:"Military Press", serie:4, rip:"10", kg:"27.5", rec:"90s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:4, rip:"12", kg:"10+10", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:4, rip:"12", kg:"20", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:4, rip:"15", kg:"19", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:5, rip:"8", kg:"60", rec:"90s", note:"🟡 IPERTROFIA — zona crescita muscolare · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:4, rip:"10", kg:"17.5+17.5", rec:"90s", note:"Dorso medio · scapole" },
          { nome:"Pulley Basso", serie:4, rip:"10", kg:"51", rec:"90s", note:"Dorso basso", avvic:[{kg:"25.0",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:4, rip:"12", kg:"12.5+12.5", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:4, rip:"12", kg:"12.5+12.5", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:5, rip:"8", kg:"70", rec:"90s", note:"🟡 IPERTROFIA — zona crescita muscolare · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"27.5",rips:"10",note:"40%"},{kg:"42.5",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:5, rip:"8", kg:"70", rec:"90s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"27.5",rips:"10",note:"40%"},{kg:"42.5",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:4, rip:"10", kg:"62.5", rec:"90s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"37.5",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:4, rip:"10", kg:"57.5", rec:"90s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"22.5",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:4, rip:"12", kg:"24+24", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:4, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 6 · IPERTROFIA ──────────────────────────────────────────────
      { num:6, fase:"IPERTROFIA", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:5, rip:"8", kg:"67.5", rec:"90s", note:"🟡 IPERTROFIA — zona crescita muscolare · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"27.5",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:4, rip:"10", kg:"17.5+17.5", rec:"90s", note:"Petto superiore" },
          { nome:"Military Press", serie:4, rip:"10", kg:"27.5", rec:"90s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:4, rip:"12", kg:"10+10", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:4, rip:"12", kg:"20", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:4, rip:"15", kg:"19", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:5, rip:"8", kg:"60", rec:"90s", note:"🟡 IPERTROFIA — zona crescita muscolare · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:4, rip:"10", kg:"17.5+17.5", rec:"90s", note:"Dorso medio · scapole" },
          { nome:"Pulley Basso", serie:4, rip:"10", kg:"51", rec:"90s", note:"Dorso basso", avvic:[{kg:"25.0",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:4, rip:"12", kg:"12.5+12.5", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:4, rip:"12", kg:"12.5+12.5", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:5, rip:"8", kg:"72.5", rec:"90s", note:"🟡 IPERTROFIA — zona crescita muscolare · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"30.0",rips:"10",note:"40%"},{kg:"42.5",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:5, rip:"8", kg:"72.5", rec:"90s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"30.0",rips:"10",note:"40%"},{kg:"42.5",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:4, rip:"10", kg:"65", rec:"90s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:4, rip:"10", kg:"60", rec:"90s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:4, rip:"12", kg:"25+25", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:4, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 7 · SCARICO ──────────────────────────────────────────────
      { num:7, fase:"SCARICO", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:3, rip:"12", kg:"56", rec:"60s", note:"🔵 SCARICO — -20% · recupero sistema nervoso · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"22.5",rips:"10",note:"40%"},{kg:"32.5",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:2, rip:"12", kg:"14+14", rec:"60s", note:"Petto superiore", avvic:[{kg:"707.5",rips:"10",note:"50%"}] },
          { nome:"Military Press", serie:2, rip:"12", kg:"22", rec:"60s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:2, rip:"15", kg:"8+8", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:2, rip:"15", kg:"17", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:2, rip:"15", kg:"15", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:3, rip:"12", kg:"50", rec:"60s", note:"🔵 SCARICO — -20% · recupero sistema nervoso · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:2, rip:"12", kg:"14+14", rec:"60s", note:"Dorso medio · scapole", avvic:[{kg:"707.5",rips:"10",note:"50%"}] },
          { nome:"Pulley Basso", serie:2, rip:"12", kg:"42", rec:"60s", note:"Dorso basso", avvic:[{kg:"20.0",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:2, rip:"15", kg:"10+10", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:2, rip:"15", kg:"10+10", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:3, rip:"12", kg:"60", rec:"60s", note:"🔵 SCARICO — -20% · recupero sistema nervoso · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:3, rip:"12", kg:"60", rec:"60s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:2, rip:"12", kg:"50", rec:"60s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:2, rip:"12", kg:"40", rec:"60s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:2, rip:"10", kg:"21+21", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:2, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 8 · FORZA ──────────────────────────────────────────────
      { num:8, fase:"FORZA", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:5, rip:"6", kg:"75", rec:"150s", note:"🔴 FORZA — 85-90% 1RM · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"30.0",rips:"10",note:"40%"},{kg:"45.0",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:4, rip:"8", kg:"20+20", rec:"90s", note:"Petto superiore", avvic:[{kg:"1010.0",rips:"10",note:"50%"}] },
          { nome:"Military Press", serie:4, rip:"8", kg:"30", rec:"90s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:3, rip:"8", kg:"10+10", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:3, rip:"8", kg:"22.5", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:3, rip:"15", kg:"21", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:5, rip:"6", kg:"65", rec:"150s", note:"🔴 FORZA — 85-90% 1RM · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:4, rip:"8", kg:"20+20", rec:"90s", note:"Dorso medio · scapole", avvic:[{kg:"1010.0",rips:"10",note:"50%"}] },
          { nome:"Pulley Basso", serie:4, rip:"8", kg:"55", rec:"90s", note:"Dorso basso", avvic:[{kg:"27.5",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:3, rip:"8", kg:"15+15", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:3, rip:"8", kg:"15+15", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:5, rip:"6", kg:"80", rec:"150s", note:"🔴 FORZA — 85-90% 1RM · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"32.5",rips:"10",note:"40%"},{kg:"47.5",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:5, rip:"6", kg:"80", rec:"150s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"32.5",rips:"10",note:"40%"},{kg:"47.5",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:4, rip:"8", kg:"72.5", rec:"90s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"30.0",rips:"10",note:"40%"},{kg:"42.5",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:4, rip:"8", kg:"70", rec:"90s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"27.5",rips:"10",note:"40%"},{kg:"42.5",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:3, rip:"8", kg:"28+28", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:3, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 9 · FORZA ──────────────────────────────────────────────
      { num:9, fase:"FORZA", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:5, rip:"5", kg:"75", rec:"150s", note:"🔴 FORZA — 85-90% 1RM · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"30.0",rips:"10",note:"40%"},{kg:"45.0",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:4, rip:"8", kg:"20+20", rec:"90s", note:"Petto superiore", avvic:[{kg:"1010.0",rips:"10",note:"50%"}] },
          { nome:"Military Press", serie:4, rip:"8", kg:"30", rec:"90s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:3, rip:"8", kg:"10+10", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:3, rip:"8", kg:"22.5", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:3, rip:"15", kg:"21", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:5, rip:"5", kg:"67.5", rec:"150s", note:"🔴 FORZA — 85-90% 1RM · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"27.5",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:4, rip:"8", kg:"20+20", rec:"90s", note:"Dorso medio · scapole", avvic:[{kg:"1010.0",rips:"10",note:"50%"}] },
          { nome:"Pulley Basso", serie:4, rip:"8", kg:"57", rec:"90s", note:"Dorso basso", avvic:[{kg:"27.5",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:3, rip:"8", kg:"15+15", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:3, rip:"8", kg:"15+15", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:5, rip:"5", kg:"80", rec:"150s", note:"🔴 FORZA — 85-90% 1RM · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"32.5",rips:"10",note:"40%"},{kg:"47.5",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:5, rip:"5", kg:"80", rec:"150s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"32.5",rips:"10",note:"40%"},{kg:"47.5",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:4, rip:"8", kg:"75", rec:"90s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"30.0",rips:"10",note:"40%"},{kg:"45.0",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:4, rip:"8", kg:"72.5", rec:"90s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"30.0",rips:"10",note:"40%"},{kg:"42.5",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:3, rip:"8", kg:"28+28", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:3, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 10 · FORZA ──────────────────────────────────────────────
      { num:10, fase:"FORZA", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:5, rip:"4", kg:"75", rec:"150s", note:"🔴 FORZA — 85-90% 1RM · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"30.0",rips:"10",note:"40%"},{kg:"45.0",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:4, rip:"8", kg:"20+20", rec:"90s", note:"Petto superiore", avvic:[{kg:"1010.0",rips:"10",note:"50%"}] },
          { nome:"Military Press", serie:4, rip:"8", kg:"32.5", rec:"90s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:3, rip:"8", kg:"11+11", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:3, rip:"8", kg:"25", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:3, rip:"15", kg:"23", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:5, rip:"4", kg:"67.5", rec:"150s", note:"🔴 FORZA — 85-90% 1RM · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"27.5",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:4, rip:"8", kg:"20+20", rec:"90s", note:"Dorso medio · scapole", avvic:[{kg:"1010.0",rips:"10",note:"50%"}] },
          { nome:"Pulley Basso", serie:4, rip:"8", kg:"57", rec:"90s", note:"Dorso basso", avvic:[{kg:"27.5",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:3, rip:"8", kg:"15+15", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:3, rip:"8", kg:"15+15", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:5, rip:"4", kg:"80", rec:"150s", note:"🔴 FORZA — 85-90% 1RM · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"32.5",rips:"10",note:"40%"},{kg:"47.5",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:5, rip:"4", kg:"80", rec:"150s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"32.5",rips:"10",note:"40%"},{kg:"47.5",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:4, rip:"8", kg:"77.5", rec:"90s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"30.0",rips:"10",note:"40%"},{kg:"47.5",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:4, rip:"8", kg:"75", rec:"90s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"30.0",rips:"10",note:"40%"},{kg:"45.0",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:3, rip:"8", kg:"28+28", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:3, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 11 · SCARICO ──────────────────────────────────────────────
      { num:11, fase:"SCARICO", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:3, rip:"6", kg:"62", rec:"90s", note:"🔵 SECONDO SCARICO — prepara il picco · P", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"37.5",rips:"6",note:"60%"}] },
          { nome:"Panca Inclinata", serie:2, rip:"8", kg:"16+16", rec:"60s", note:"Petto superiore", avvic:[{kg:"807.5",rips:"10",note:"50%"}] },
          { nome:"Military Press", serie:2, rip:"8", kg:"26", rec:"60s", note:"Spalle", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"20",rips:"10",note:"40%"},{kg:"30",rips:"6",note:"60%"}] },
          { nome:"Alzate Laterali", serie:2, rip:"8", kg:"9+9", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:2, rip:"8", kg:"20", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:2, rip:"15", kg:"18", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:3, rip:"6", kg:"56", rec:"90s", note:"🔵 SECONDO SCARICO — prepara il picco · D", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"22.5",rips:"10",note:"40%"},{kg:"32.5",rips:"6",note:"60%"}] },
          { nome:"Rematore Manubri", serie:2, rip:"8", kg:"16+16", rec:"60s", note:"Dorso medio · scapole", avvic:[{kg:"807.5",rips:"10",note:"50%"}] },
          { nome:"Pulley Basso", serie:2, rip:"8", kg:"48", rec:"60s", note:"Dorso basso", avvic:[{kg:"25.0",rips:"10",note:"50%"}] },
          { nome:"Curl Bicipiti", serie:2, rip:"8", kg:"12+12", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:2, rip:"8", kg:"12+12", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:3, rip:"6", kg:"66", rec:"90s", note:"🔵 SECONDO SCARICO — prepara il picco · Q", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"27.5",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Stacco da Terra", serie:3, rip:"6", kg:"67", rec:"90s", note:"Catena posteriore", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"27.5",rips:"10",note:"40%"},{kg:"40.0",rips:"6",note:"60%"}] },
          { nome:"Romanian Deadlift", serie:2, rip:"8", kg:"60", rec:"60s", note:"Femorali · MANCAVA nel programma precedente", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"25.0",rips:"10",note:"40%"},{kg:"35.0",rips:"6",note:"60%"}] },
          { nome:"Hip Thrust", serie:2, rip:"8", kg:"55", rec:"60s", note:"Glutei · stabilità lombare · MANCAVA", avvic:[{kg:"barra",rips:"15",note:"Mobilità"},{kg:"22.5",rips:"10",note:"40%"},{kg:"32.5",rips:"6",note:"60%"}] },
          { nome:"Bulgarian Split Squat", serie:2, rip:"8", kg:"23+23", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:2, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
      // ── SETTIMANA 12 · TEST ELITE ──────────────────────────────────────────────
      { num:12, fase:"TEST ELITE", giorni:[
        { giorno:"SCHEDA A · Upper Push · Petto + Spalle + Tricipiti", esercizi:[
          { nome:"Panca Piana", serie:1, rip:"3", kg:"80", rec:"240s", note:"🏆 TEST ELITE — 92% 1RM · verifica massimali · P" },
          { nome:"Panca Inclinata", serie:3, rip:"6", kg:"20+20", rec:"120s", note:"Petto superiore" },
          { nome:"Military Press", serie:3, rip:"6", kg:"36", rec:"120s", note:"Spalle" },
          { nome:"Alzate Laterali", serie:3, rip:"6", kg:"13+13", rec:"60s", note:"Deltoide laterale" },
          { nome:"Tricep Pushdown", serie:3, rip:"6", kg:"25", rec:"60s", note:"Tricipiti" },
          { nome:"Face Pull", serie:3, rip:"15", kg:"25", rec:"60s", note:"Cuffia rotatori · protezione spalle" },
        ]},
        { giorno:"SCHEDA B · Upper Pull · Dorso + Bicipiti", esercizi:[
          { nome:"Lat Machine", serie:1, rip:"3", kg:"74", rec:"240s", note:"🏆 TEST ELITE — 92% 1RM · verifica massimali · D" },
          { nome:"Rematore Manubri", serie:3, rip:"6", kg:"24+24", rec:"120s", note:"Dorso medio · scapole" },
          { nome:"Pulley Basso", serie:3, rip:"6", kg:"63", rec:"120s", note:"Dorso basso" },
          { nome:"Curl Bicipiti", serie:3, rip:"6", kg:"15+15", rec:"60s", note:"Bicipiti" },
          { nome:"Curl Martello", serie:3, rip:"6", kg:"15+15", rec:"60s", note:"Brachiale · avambraccio" },
        ]},
        { giorno:"SCHEDA C · Lower · Gambe + Glutei + Core", esercizi:[
          { nome:"Squat", serie:1, rip:"3", kg:"86", rec:"240s", note:"🏆 TEST ELITE — 92% 1RM · verifica massimali · Q" },
          { nome:"Stacco da Terra", serie:1, rip:"3", kg:"87", rec:"240s", note:"Catena posteriore" },
          { nome:"Romanian Deadlift", serie:3, rip:"6", kg:"82", rec:"120s", note:"Femorali · MANCAVA nel programma precedente" },
          { nome:"Hip Thrust", serie:3, rip:"6", kg:"80", rec:"120s", note:"Glutei · stabilità lombare · MANCAVA" },
          { nome:"Bulgarian Split Squat", serie:3, rip:"6", kg:"30+30", rec:"90s", note:"Monopodalico · equilibrio" },
          { nome:"Plank", serie:3, rip:"60s", kg:"—", rec:"60s", note:"Core" },
        ]},
      ]},
    ],
  },

  { id:17, name:"Programma Corsa · 10km", client:"Luigi Martinelli", clientId:5, weeks:16, exercises:0, level:"Ripresa", color:"#FF9F43",
    obiettivo:"10km a 4:45/km · ripresa progressiva",
    fisso:false,
    gara:{ nome:"Obiettivo personale", distanza:"10 km @ 4:45/km" },
    settimane:[
      // FASE 1 · RIATTIVAZIONE (sett. 1-4)
      { fase:"Fase 1 · Riattivazione", km_totali:10, obiettivo_settimana:"Riabituare il corpo alla corsa continua", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"20-25 min", ritmo:"6:30/km", note:"Corsa/camminata alternata. Se senti i flessori fermati subito. Poi esercizi flessori.", struttura:"3 min corsa + 2 min camminata × 4-5 volte" },
        { giorno:"Venerdì", tipo:"fondo_lento", distanza:"20 min", ritmo:"6:30/km", note:"Corsa continua lenta — nessuna fretta. Ascolta il corpo.", struttura:"Ritmo costante e confortevole" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"25 min", ritmo:"6:20/km", note:"La corsa più lunga della settimana — ancora molto controllata.", struttura:"Ritmo costante" },
      ]},
      { fase:"Fase 1 · Riattivazione", km_totali:11, obiettivo_settimana:"Aumentare il tempo continuo", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"25 min", ritmo:"6:20/km", note:"Prima corsa continua senza camminata. Stop se flessori cedono.", struttura:"Corsa continua leggera + esercizi flessori" },
        { giorno:"Venerdì", tipo:"fondo_lento", distanza:"22 min", ritmo:"6:20/km", note:"Corsa continua", struttura:"Ritmo costante" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"28 min", ritmo:"6:10/km", note:"Aggiungi 3 minuti rispetto alla scorsa settimana", struttura:"Ritmo costante" },
      ]},
      { fase:"Fase 1 · Riattivazione", km_totali:13, obiettivo_settimana:"Consolidare la corsa continua", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"25 min", ritmo:"6:10/km", note:"Corsa continua + esercizi flessori dopo", struttura:"Corsa leggera poi skip basso 3×30m, affondo isometrico 3×30s" },
        { giorno:"Venerdì", tipo:"fondo_lento", distanza:"25 min", ritmo:"6:10/km", note:"Corsa continua", struttura:"Ritmo costante" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"32 min", ritmo:"6:00/km", note:"Prima uscita oltre i 30 minuti", struttura:"Ritmo costante" },
      ]},
      { fase:"Fase 1 · Riattivazione", km_totali:15, obiettivo_settimana:"Testare i 5km continui", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"25 min", ritmo:"6:00/km", note:"Rigenerante + esercizi flessori potenziati", struttura:"Corsa + skip basso 3×30m + balzi sinistro 3×6 + affondo isometrico" },
        { giorno:"Venerdì", tipo:"fondo_lento", distanza:"28 min", ritmo:"6:00/km", note:"Corsa continua", struttura:"Ritmo costante" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"5 km", ritmo:"5:50/km", note:"Prima uscita a km — obiettivo 5km senza fermarsi", struttura:"Ritmo costante — festeggia se ci riesci!" },
      ]},
      // FASE 2 · COSTRUZIONE (sett. 5-8)
      { fase:"Fase 2 · Costruzione", km_totali:17, obiettivo_settimana:"Aumentare il volume", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"30 min", ritmo:"5:50/km", note:"Rigenerante — mai qualità dopo il lunedì di palestra", struttura:"Corsa leggera + esercizi flessori" },
        { giorno:"Venerdì", tipo:"progressivo", distanza:"5 km", ritmo:"5:30/km", note:"Primo lavoro progressivo", struttura:"2km @ 5:50 → 2km @ 5:30 → 1km @ 5:20" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"6 km", ritmo:"5:45/km", note:"Fondo lungo — ascolta i flessori", struttura:"Ritmo costante" },
      ]},
      { fase:"Fase 2 · Costruzione", km_totali:19, obiettivo_settimana:"Consolidare i 6km", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"30 min", ritmo:"5:45/km", note:"Rigenerante + flessori", struttura:"Corsa + esercizi specifici sinistro" },
        { giorno:"Venerdì", tipo:"progressivo", distanza:"6 km", ritmo:"5:20/km", note:"Progressivo più lungo", struttura:"2km @ 5:40 → 2km @ 5:20 → 2km @ 5:10" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"7 km", ritmo:"5:40/km", note:"Fondo lungo — +1km rispetto alla scorsa", struttura:"Ritmo costante" },
      ]},
      { fase:"Fase 2 · Costruzione", km_totali:20, obiettivo_settimana:"Prime ripetute brevi", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"30 min", ritmo:"5:40/km", note:"Rigenerante — recupero attivo", struttura:"Corsa + flessori" },
        { giorno:"Venerdì", tipo:"ripetute", distanza:"6 km", ritmo:"5:00/km", note:"Prime ripetute — brevi e controllate", struttura:"1.5km riscaldamento + 4×600m @ 4:55 rec. 90s + 1km defaticamento" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"8 km", ritmo:"5:35/km", note:"Fondo lungo", struttura:"Ritmo costante" },
      ]},
      { fase:"Fase 2 · Costruzione", km_totali:18, obiettivo_settimana:"Scarico — recupera le energie", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"25 min", ritmo:"6:00/km", note:"Settimana di scarico — vai piano", struttura:"Corsa leggera + flessori" },
        { giorno:"Venerdì", tipo:"scarico", distanza:"5 km", ritmo:"5:50/km", note:"Corsa controllata", struttura:"Ritmo comodo" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"7 km", ritmo:"5:40/km", note:"Fondo scarico", struttura:"Ritmo costante senza forzare" },
      ]},
      // FASE 3 · SVILUPPO RITMO (sett. 9-12)
      { fase:"Fase 3 · Sviluppo Ritmo", km_totali:22, obiettivo_settimana:"Avvicinarsi al ritmo obiettivo", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"35 min", ritmo:"5:30/km", note:"Rigenerante + potenziamento flessori avanzato", struttura:"Corsa + balzi sinistro 4×8 + corsa calciata 3×30m" },
        { giorno:"Venerdì", tipo:"ripetute", distanza:"7 km", ritmo:"4:50/km", note:"Ripetute più lunghe — avvicini il ritmo gara", struttura:"2km riscaldamento + 3×800m @ 4:50 rec. 2min + 2km defaticamento" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"9 km", ritmo:"5:30/km", note:"Primo fondo lungo sopra i 9km", struttura:"Ritmo costante" },
      ]},
      { fase:"Fase 3 · Sviluppo Ritmo", km_totali:24, obiettivo_settimana:"Consolidare il ritmo 5:00", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"35 min", ritmo:"5:25/km", note:"Rigenerante + flessori", struttura:"Corsa + esercizi specifici" },
        { giorno:"Venerdì", tipo:"progressivo", distanza:"7 km", ritmo:"4:55/km", note:"Progressivo lungo", struttura:"2km @ 5:20 → 3km @ 5:00 → 2km @ 4:50" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"10 km", ritmo:"5:25/km", note:"Primo 10km! Ritmo lento — solo completarlo", struttura:"Ritmo costante" },
      ]},
      { fase:"Fase 3 · Sviluppo Ritmo", km_totali:25, obiettivo_settimana:"Ripetute al ritmo gara", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"35 min", ritmo:"5:20/km", note:"Rigenerante + flessori", struttura:"Corsa + esercizi" },
        { giorno:"Venerdì", tipo:"ripetute", distanza:"8 km", ritmo:"4:45/km", note:"Ripetute vicine al ritmo obiettivo", struttura:"2km riscaldamento + 4×1km @ 4:45 rec. 2min + 2km defaticamento" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"11 km", ritmo:"5:20/km", note:"Fondo lungo — gestisci i flessori", struttura:"Ritmo costante con attenzione al sinistro" },
      ]},
      { fase:"Fase 3 · Sviluppo Ritmo", km_totali:19, obiettivo_settimana:"Scarico di metà programma", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"25 min", ritmo:"5:45/km", note:"Scarico — gambe fresche", struttura:"Corsa leggera + flessori" },
        { giorno:"Venerdì", tipo:"scarico", distanza:"5 km", ritmo:"5:30/km", note:"Corsa controllata", struttura:"Ritmo comodo" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"8 km", ritmo:"5:30/km", note:"Fondo scarico", struttura:"Nessuna pressione" },
      ]},
      // FASE 4 · CONSOLIDAMENTO (sett. 13-16)
      { fase:"Fase 4 · Consolidamento", km_totali:27, obiettivo_settimana:"Ritmo gara su distanze crescenti", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"40 min", ritmo:"5:15/km", note:"Rigenerante + flessori completo", struttura:"Corsa + skip + balzi + corsa calciata + affondo isometrico" },
        { giorno:"Venerdì", tipo:"ritmo_gara", distanza:"7 km", ritmo:"4:45/km", note:"Ritmo gara su 5km centrali", struttura:"1km riscaldamento + 5km @ 4:45 + 1km defaticamento" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"12 km", ritmo:"5:15/km", note:"Fondo lungo — gestisci il sinistro", struttura:"Costante con attenzione" },
      ]},
      { fase:"Fase 4 · Consolidamento", km_totali:28, obiettivo_settimana:"Confermare la forma", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"40 min", ritmo:"5:10/km", note:"Rigenerante + flessori", struttura:"Completo come settimana scorsa" },
        { giorno:"Venerdì", tipo:"ritmo_gara", distanza:"8 km", ritmo:"4:45/km", note:"Ritmo gara su 6km centrali", struttura:"1km riscaldamento + 6km @ 4:45 + 1km defaticamento" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"13 km", ritmo:"5:10/km", note:"Fondo lungo", struttura:"Costante" },
      ]},
      { fase:"Fase 4 · Consolidamento", km_totali:27, obiettivo_settimana:"Test 8km a ritmo gara", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"35 min", ritmo:"5:15/km", note:"Rigenerante + flessori", struttura:"Corsa + esercizi specifici" },
        { giorno:"Venerdì", tipo:"ritmo_gara", distanza:"9 km", ritmo:"4:45/km", note:"Il test finale — 8km al ritmo obiettivo", struttura:"1km riscaldamento + 8km @ 4:45 + defaticamento" },
        { giorno:"Domenica", tipo:"fondo_lento", distanza:"12 km", ritmo:"5:10/km", note:"Fondo lungo pre-scarico", struttura:"Costante" },
      ]},
      { fase:"Fase 4 · Consolidamento", km_totali:18, obiettivo_settimana:"Scarico finale — arriva fresco al test", sessioni:[
        { giorno:"Martedì", tipo:"scarico", distanza:"25 min", ritmo:"5:30/km", note:"Leggero — gambe fresche", struttura:"Corsa + flessori leggeri" },
        { giorno:"Venerdì", tipo:"scarico", distanza:"5 km", ritmo:"5:20/km", note:"Ultima uscita veloce — breve", struttura:"2km riscaldamento + 2km @ 4:45 + 1km defaticamento" },
        { giorno:"Domenica", tipo:"ritmo_gara", distanza:"10 km", ritmo:"4:45/km", note:"🎯 TEST FINALE — 10km a 4:45/km. Ce la fai Luigi!", struttura:"1km riscaldamento + 8km @ 4:45 + 1km defaticamento" },
      ]},
    ]
  },

  { id:18, name:"Scheda Atletica · Flessori e Corsa", client:"Luigi Martinelli", clientId:5, weeks:16, exercises:0, level:"Compensazione", color:"#C9B1FF",
    obiettivo:"Potenziamento flessori · focus sinistro",
    fisso:true,
    settimane:[
      { fase:"Settimana tipo — dopo corsa martedì", km_totali:0, obiettivo_settimana:"Rieducare il pattern neuromotorio del sinistro", sessioni:[
        { giorno:"Martedì — dopo la corsa", tipo:"benessere", distanza:"15-20 min", ritmo:"—", note:"Fare sempre a corpo caldo dopo la corsa rigenerante", struttura:"Skip basso 3×30m → Skip alto 3×20m → Corsa calciata 3×30m → Balzi monogamba sinistro 3×6-8 → Affondo isometrico flessore 3×30s/lato → Plank laterale sinistro 3×20s → Stretching flessore sinistro 3×40s" },
      ]},
    ]
  },

  // ── GIANNI CAPURSO ───────────────────────────────────────────────────────────
  { id:21, name:"Scheda Martedì · Total Body", client:"Gianni Capurso", clientId:14, weeks:12, exercises:10, level:"Intermedio", color:"#74B9FF", workout:[
    {name:"CIRCUITO ADDOMINALI", sets:0, reps:"—", rest:"—", note:"Nessun recupero tra gli esercizi"},
    {name:"Plank",                  sets:1, reps:"90s",     rest:"—",   note:"Isometrico",         forza:[{sets:"1",kg:"—",reps:"90s",    rest:"—",  tipo:"volume"}]},
    {name:"Estensioni Gamba Tesa",  sets:1, reps:"20/gamba",rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20/g",   rest:"—",  tipo:"volume"}]},
    {name:"Crunch",                 sets:1, reps:"30",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"30",     rest:"—",  tipo:"volume"}]},
    {name:"Alzata del Bacino",      sets:1, reps:"20",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20",     rest:"—",  tipo:"volume"}]},
    {name:"Tocco al Tallone",       sets:1, reps:"40s",     rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"40s",    rest:"—",  tipo:"volume"}]},
    {name:"Alzata Bacino Monogamba",sets:1, reps:"10/gamba",rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"10/g",   rest:"—",  tipo:"volume"}]},
    {name:"Reverse Crunch",         sets:1, reps:"20",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20",     rest:"—",  tipo:"volume"}]},
    {name:"Bacino Isometrico",      sets:1, reps:"40s",     rest:"60s", note:"Rec. 60s poi gambe", forza:[{sets:"1",kg:"—",reps:"40s",    rest:"60s",tipo:"volume"}]},
    {name:"GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Squat", sets:5, reps:"varie", rest:"60s", note:"Avvic. 1×10@20kg → Forza 4×5@30kg",
      warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"}],
      forza:[{sets:"1",kg:"30",reps:"5",rest:"60s",tipo:"forza"},{sets:"1",kg:"30",reps:"5",rest:"60s",tipo:"forza"},{sets:"1",kg:"30",reps:"5",rest:"60s",tipo:"forza"},{sets:"1",kg:"30",reps:"5",rest:"60s",tipo:"forza"}]},
    {name:"Stacco da Terra", sets:4, reps:"10", rest:"60s", note:"20kg",
      forza:[{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Squat Isometrico", sets:4, reps:"40s", rest:"60s", note:"4×40s statici",
      forza:[{sets:"1",kg:"—",reps:"40s",rest:"60s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"60s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"60s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"60s",tipo:"volume"}]},
    {name:"PARTE ALTA · SUPERSERIE", sets:0, reps:"—", rest:"—", note:"Lat Machine + Panca Inclinata alternati · rec. 60s"},
    {name:"Lat Machine", sets:4, reps:"varie", rest:"60s", note:"Avvic. 1×10@25kg → Forza 3×8@35kg · superserie con Panca",
      warmup:[{sets:"1",kg:"25",reps:"10",rest:"60s"}],
      forza:[{sets:"1",kg:"35",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"35",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"35",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"Panca Inclinata con Manubri", sets:4, reps:"varie", rest:"60s", note:"Avvic. 1×10@6kg → Forza 3×8@8kg · superserie con Lat",
      warmup:[{sets:"1",kg:"6+6",reps:"10",rest:"60s"}],
      forza:[{sets:"1",kg:"8+8",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"8+8",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"8+8",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"BRACCIA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Curl Bicipiti con Manubri", sets:3, reps:"10", rest:"60s", note:"5kg per manubrio",
      forza:[{sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Dip Corpo Libero", sets:3, reps:"10", rest:"60s", note:"Corpo libero",
      forza:[{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"}]},
  ]},

  // ── CHIARA CAPURSO ────────────────────────────────────────────────────────────
  { id:22, name:"Scheda Martedì · Total Body", client:"Chiara Capurso", clientId:15, weeks:12, exercises:10, level:"Intermedio", color:"#FF9F43", workout:[
    {name:"CIRCUITO ADDOMINALI", sets:0, reps:"—", rest:"—", note:"Nessun recupero tra gli esercizi"},
    {name:"Plank",                  sets:1, reps:"90s",     rest:"—",   note:"Isometrico",         forza:[{sets:"1",kg:"—",reps:"90s",    rest:"—",  tipo:"volume"}]},
    {name:"Estensioni Gamba Tesa",  sets:1, reps:"20/gamba",rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20/g",   rest:"—",  tipo:"volume"}]},
    {name:"Crunch",                 sets:1, reps:"30",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"30",     rest:"—",  tipo:"volume"}]},
    {name:"Alzata del Bacino",      sets:1, reps:"20",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20",     rest:"—",  tipo:"volume"}]},
    {name:"Tocco al Tallone",       sets:1, reps:"40s",     rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"40s",    rest:"—",  tipo:"volume"}]},
    {name:"Alzata Bacino Monogamba",sets:1, reps:"10/gamba",rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"10/g",   rest:"—",  tipo:"volume"}]},
    {name:"Reverse Crunch",         sets:1, reps:"20",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20",     rest:"—",  tipo:"volume"}]},
    {name:"Bacino Isometrico",      sets:1, reps:"40s",     rest:"60s", note:"Rec. 60s poi gambe", forza:[{sets:"1",kg:"—",reps:"40s",    rest:"60s",tipo:"volume"}]},
    {name:"GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 60s · pesi da confermare"},
    {name:"Squat", sets:5, reps:"varie", rest:"60s", note:"Avvic. 1×10@10kg → Forza 4×5@15kg · modifica peso",
      warmup:[{sets:"1",kg:"10",reps:"10",rest:"60s"}],
      forza:[{sets:"1",kg:"15",reps:"5",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"5",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"5",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"5",rest:"60s",tipo:"forza"}]},
    {name:"Stacco da Terra", sets:4, reps:"10", rest:"60s", note:"15kg · modifica peso",
      forza:[{sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Squat Isometrico", sets:4, reps:"40s", rest:"60s", note:"4×40s statici",
      forza:[{sets:"1",kg:"—",reps:"40s",rest:"60s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"60s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"60s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"60s",tipo:"volume"}]},
    {name:"PARTE ALTA · SUPERSERIE", sets:0, reps:"—", rest:"—", note:"Lat Machine + Panca Inclinata · rec. 60s · pesi da confermare"},
    {name:"Lat Machine", sets:4, reps:"varie", rest:"60s", note:"Avvic. 1×10@20kg → Forza 3×8@25kg · modifica peso",
      warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"}],
      forza:[{sets:"1",kg:"25",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"25",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"25",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"Panca Inclinata con Manubri", sets:4, reps:"varie", rest:"60s", note:"Avvic. 1×10@4kg → Forza 3×8@6kg · modifica peso",
      warmup:[{sets:"1",kg:"4+4",reps:"10",rest:"60s"}],
      forza:[{sets:"1",kg:"6+6",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"BRACCIA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Curl Bicipiti con Manubri", sets:3, reps:"10", rest:"60s", note:"3kg per manubrio · modifica peso",
      forza:[{sets:"1",kg:"3",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"3",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"3",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Dip Corpo Libero", sets:3, reps:"10", rest:"60s", note:"Corpo libero",
      forza:[{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"}]},
  ]},

  { id:23, name:"Scheda Giovedì · Total Body", client:"Gianni Capurso", clientId:14, weeks:12, exercises:10, level:"Intermedio", color:"#74B9FF", workout:[
    {name:"CIRCUITO ADDOMINALI", sets:0, reps:"—", rest:"—", note:"Nessun recupero tra gli esercizi"},
    {name:"Plank",                  sets:1, reps:"90s",     rest:"—",   note:"Isometrico",         forza:[{sets:"1",kg:"—",reps:"90s",  rest:"—",  tipo:"volume"}]},
    {name:"Estensioni Gamba Tesa",  sets:1, reps:"20/gamba",rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20/g", rest:"—",  tipo:"volume"}]},
    {name:"Crunch",                 sets:1, reps:"30",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"30",   rest:"—",  tipo:"volume"}]},
    {name:"Alzata del Bacino",      sets:1, reps:"20",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20",   rest:"—",  tipo:"volume"}]},
    {name:"Tocco al Tallone",       sets:1, reps:"40s",     rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"40s",  rest:"—",  tipo:"volume"}]},
    {name:"Alzata Bacino Monogamba",sets:1, reps:"10/gamba",rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"10/g", rest:"—",  tipo:"volume"}]},
    {name:"Reverse Crunch",         sets:1, reps:"20",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20",   rest:"—",  tipo:"volume"}]},
    {name:"Bacino Isometrico",      sets:1, reps:"40s",     rest:"60s", note:"Rec. 60s poi gambe", forza:[{sets:"1",kg:"—",reps:"40s",  rest:"60s",tipo:"volume"}]},
    {name:"GAMBE · MONOPODALICO", sets:0, reps:"—", rest:"—", note:"Rec. 60s · Salite box rec. 40s"},
    {name:"Affondi con Manubri", sets:3, reps:"16 alt.", rest:"60s", note:"4kg per manubrio · 8 per gamba",
      forza:[{sets:"1",kg:"4+4",reps:"16 alt.",rest:"60s",tipo:"forza"},{sets:"1",kg:"4+4",reps:"16 alt.",rest:"60s",tipo:"forza"},{sets:"1",kg:"4+4",reps:"16 alt.",rest:"60s",tipo:"forza"}]},
    {name:"Bulgarian Split Squat", sets:4, reps:"8/gamba", rest:"60s", note:"Corpo libero · piede su panca",
      forza:[{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"}]},
    {name:"Salite sulla Box Monogamba", sets:4, reps:"8/gamba", rest:"40s", note:"40s rec. tra le serie",
      forza:[{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"40s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"40s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"40s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"40s",tipo:"forza"}]},
    {name:"PARTE ALTA · DORSO + PETTO", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Rematore con Manubri", sets:4, reps:"8", rest:"60s", note:"7.5kg per manubrio · 15kg totali",
      forza:[{sets:"1",kg:"7.5+7.5",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"7.5+7.5",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"7.5+7.5",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"7.5+7.5",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"TRX Row", sets:4, reps:"8", rest:"60s", note:"Corpo libero · contrazione scapole",
      forza:[{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"Push Up", sets:4, reps:"10", rest:"60s", note:"Corpo libero",
      forza:[{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"}]},
    {name:"CHIUSURA · SPALLE + BRACCIA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Alzate Laterali", sets:3, reps:"10", rest:"60s", note:"4kg per manubrio",
      forza:[{sets:"1",kg:"4+4",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"4+4",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"4+4",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Curl Bicipiti con Manubri", sets:3, reps:"10", rest:"60s", note:"5kg per manubrio",
      forza:[{sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Dip Corpo Libero", sets:3, reps:"10", rest:"60s", note:"Corpo libero",
      forza:[{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"}]},
  ]},

  { id:24, name:"Scheda Giovedì · Total Body", client:"Chiara Capurso", clientId:15, weeks:12, exercises:10, level:"Intermedio", color:"#FF9F43", workout:[
    {name:"CIRCUITO ADDOMINALI", sets:0, reps:"—", rest:"—", note:"Nessun recupero tra gli esercizi"},
    {name:"Plank",                  sets:1, reps:"90s",     rest:"—",   note:"Isometrico",         forza:[{sets:"1",kg:"—",reps:"90s",  rest:"—",  tipo:"volume"}]},
    {name:"Estensioni Gamba Tesa",  sets:1, reps:"20/gamba",rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20/g", rest:"—",  tipo:"volume"}]},
    {name:"Crunch",                 sets:1, reps:"30",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"30",   rest:"—",  tipo:"volume"}]},
    {name:"Alzata del Bacino",      sets:1, reps:"20",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20",   rest:"—",  tipo:"volume"}]},
    {name:"Tocco al Tallone",       sets:1, reps:"40s",     rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"40s",  rest:"—",  tipo:"volume"}]},
    {name:"Alzata Bacino Monogamba",sets:1, reps:"10/gamba",rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"10/g", rest:"—",  tipo:"volume"}]},
    {name:"Reverse Crunch",         sets:1, reps:"20",      rest:"—",   note:"Senza recupero",     forza:[{sets:"1",kg:"—",reps:"20",   rest:"—",  tipo:"volume"}]},
    {name:"Bacino Isometrico",      sets:1, reps:"40s",     rest:"60s", note:"Rec. 60s poi gambe", forza:[{sets:"1",kg:"—",reps:"40s",  rest:"60s",tipo:"volume"}]},
    {name:"GAMBE · MONOPODALICO", sets:0, reps:"—", rest:"—", note:"Rec. 60s · pesi da confermare"},
    {name:"Affondi con Manubri", sets:3, reps:"16 alt.", rest:"60s", note:"2kg per manubrio · modifica peso",
      forza:[{sets:"1",kg:"2+2",reps:"16 alt.",rest:"60s",tipo:"forza"},{sets:"1",kg:"2+2",reps:"16 alt.",rest:"60s",tipo:"forza"},{sets:"1",kg:"2+2",reps:"16 alt.",rest:"60s",tipo:"forza"}]},
    {name:"Bulgarian Split Squat", sets:4, reps:"8/gamba", rest:"60s", note:"Corpo libero",
      forza:[{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"60s",tipo:"forza"}]},
    {name:"Salite sulla Box Monogamba", sets:4, reps:"8/gamba", rest:"40s", note:"40s rec. tra le serie",
      forza:[{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"40s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"40s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"40s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8/gamba",rest:"40s",tipo:"forza"}]},
    {name:"PARTE ALTA · DORSO + PETTO", sets:0, reps:"—", rest:"—", note:"Rec. 60s · pesi da confermare"},
    {name:"Rematore con Manubri", sets:4, reps:"8", rest:"60s", note:"5kg per manubrio · modifica peso",
      forza:[{sets:"1",kg:"5+5",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"5+5",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"5+5",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"5+5",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"TRX Row", sets:4, reps:"8", rest:"60s", note:"Corpo libero",
      forza:[{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"Push Up", sets:4, reps:"10", rest:"60s", note:"Corpo libero",
      forza:[{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"volume"}]},
    {name:"CHIUSURA · SPALLE + BRACCIA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Alzate Laterali", sets:3, reps:"10", rest:"60s", note:"2kg per manubrio · modifica peso",
      forza:[{sets:"1",kg:"2+2",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"2+2",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"2+2",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Curl Bicipiti con Manubri", sets:3, reps:"10", rest:"60s", note:"3kg per manubrio · modifica peso",
      forza:[{sets:"1",kg:"3",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"3",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"3",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Dip Corpo Libero", sets:3, reps:"10", rest:"60s", note:"Corpo libero",
      forza:[{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"}]},
  ]},

  { id:15, name:"Scheda Martedì · Forza", client:"Alessandra Inverardi", clientId:10, weeks:12, exercises:8, level:"Intermedio", color:"#A8E6CF", workout:[

    {name:"GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 120s"},

    {name:"Squat con Kettlebell",
      sets:4, reps:"12", rest:"120s", note:"20kg · postura eretta",
      forza:[{sets:"1",kg:"20",reps:"12",rest:"120s",tipo:"forza"},{sets:"1",kg:"20",reps:"12",rest:"120s",tipo:"forza"},{sets:"1",kg:"20",reps:"12",rest:"120s",tipo:"forza"},{sets:"1",kg:"20",reps:"12",rest:"120s",tipo:"forza"}]
    },

    {name:"Hip Thrust",
      sets:5, reps:"10", rest:"120s", note:"40kg · pausa in contrazione",
      forza:[{sets:"1",kg:"40",reps:"10",rest:"120s",tipo:"forza"},{sets:"1",kg:"40",reps:"10",rest:"120s",tipo:"forza"},{sets:"1",kg:"40",reps:"10",rest:"120s",tipo:"forza"},{sets:"1",kg:"40",reps:"10",rest:"120s",tipo:"forza"},{sets:"1",kg:"40",reps:"10",rest:"120s",tipo:"forza"}]
    },

    {name:"Salite sulla Box Monogamba",
      sets:4, reps:"8/gamba", rest:"120s", note:"6kg manubri · alternare le gambe",
      forza:[{sets:"1",kg:"6+6",reps:"8/gamba",rest:"120s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"8/gamba",rest:"120s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"8/gamba",rest:"120s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"8/gamba",rest:"120s",tipo:"forza"}]
    },

    {name:"PARTE ALTA · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},

    {name:"Rematore con Manubri",
      sets:3, reps:"8", rest:"60s", note:"8kg per manubrio · 16kg totali",
      forza:[{sets:"1",kg:"8+8",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"8+8",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"8+8",reps:"8",rest:"60s",tipo:"forza"}]
    },

    {name:"Military Press con Manubri",
      sets:4, reps:"8", rest:"60s", note:"4kg per manubrio · 8kg totali",
      forza:[{sets:"1",kg:"4+4",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"4+4",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"4+4",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"4+4",reps:"8",rest:"60s",tipo:"forza"}]
    },

    {name:"Alzate Laterali",
      sets:3, reps:"8", rest:"60s", note:"peso da definire",
      forza:[{sets:"1",kg:"—",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"—",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"—",reps:"8",rest:"60s",tipo:"forza"}]
    },

    {name:"Curl Bicipiti con Manubri",
      sets:3, reps:"8", rest:"60s", note:"5kg per braccio",
      forza:[{sets:"1",kg:"5",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"5",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"5",reps:"8",rest:"60s",tipo:"forza"}]
    },

    {name:"Tricep Dip Corpo Libero",
      sets:3, reps:"8", rest:"60s", note:"Corpo libero · busto verticale",
      forza:[{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"8",rest:"60s",tipo:"forza"}]
    },

  ]},

  { id:16, name:"Scheda Cardio · Corsa", client:"Alessandra Inverardi", clientId:10, weeks:52, exercises:0, level:"Benessere", color:"#74B9FF",
    obiettivo:"Benessere e forma fisica",
    fisso:true,
    settimane:[
      { fase:"Settimana tipo", km_totali:16, obiettivo_settimana:"Benessere · si ripete ogni settimana", sessioni:[
        { giorno:"Mercoledì 18:30", tipo:"progressivo", distanza:"6-7 km", ritmo:"5:00 min/km", note:"Corsa veloce — lavoro sulla velocità", struttura:"2km @ 5:20 → 2km @ 5:10 → 2-3km @ 5:00" },
        { giorno:"Domenica 09:00", tipo:"fondo_lento",  distanza:"10-12 km", ritmo:"5:30-5:40 min/km", note:"Corsa lunga rigenerante — nessuna fretta, goditi la corsa", struttura:"Ritmo costante e confortevole per tutta la durata" },
      ]},
    ]
  },

  // ── SILVANO LANCINI ───────────────────────────────────────────────────────────
  { id:26, name:"Scheda Giovedì · Parte Alta + Cardio", client:"Silvano Lancini", clientId:16, weeks:12, exercises:7, level:"Intermedio", color:"#FF9F43", workout:[

    {name:"PARTE ALTA · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},

    {name:"Panca Piana",
      sets:5, reps:"6", rest:"60s", note:"Avvic. 1×6@16kg → Forza 4×6@20kg",
      warmup:[{sets:"1",kg:"16",reps:"6",rest:"60s"}],
      forza:[
        {sets:"1",kg:"20",reps:"6",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"20",reps:"6",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"20",reps:"6",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"20",reps:"6",rest:"60s",tipo:"forza"},
      ]
    },

    {name:"Rematore con Manubri",
      sets:4, reps:"10", rest:"60s", note:"6kg per manubrio · 12kg totali",
      forza:[
        {sets:"1",kg:"6+6",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"6+6",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"6+6",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"6+6",reps:"10",rest:"60s",tipo:"forza"},
      ]
    },

    {name:"BRACCIA · CIRCUITO", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},

    {name:"Curl Bicipiti con Manubri",
      sets:3, reps:"10", rest:"60s", note:"5kg per manubrio",
      forza:[
        {sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"5",reps:"10",rest:"60s",tipo:"forza"},
      ]
    },

    {name:"Dip Corpo Libero",
      sets:3, reps:"10", rest:"60s", note:"Corpo libero · tricipiti",
      forza:[
        {sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},
        {sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},
      ]
    },

    {name:"CIRCUITO ADDOMINALI · 2 GIRI", sets:0, reps:"—", rest:"—", note:"Nessun recupero tra gli esercizi · 2 giri completi"},

    {name:"Plank",                  sets:2, reps:"40s",     rest:"—", note:"Isometrico · 40 secondi",     forza:[{sets:"1",kg:"—",reps:"40s",rest:"—",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"—",tipo:"volume"}]},
    {name:"Estensioni Gamba Tesa",  sets:2, reps:"15/gamba",rest:"—", note:"Senza recupero",              forza:[{sets:"1",kg:"—",reps:"15/g",rest:"—",tipo:"volume"},{sets:"1",kg:"—",reps:"15/g",rest:"—",tipo:"volume"}]},
    {name:"Crunch",                 sets:2, reps:"20",      rest:"—", note:"Senza recupero",              forza:[{sets:"1",kg:"—",reps:"20",rest:"—",tipo:"volume"},{sets:"1",kg:"—",reps:"20",rest:"—",tipo:"volume"}]},
    {name:"Alzata del Bacino",      sets:2, reps:"20",      rest:"60s",note:"Rec. 60s poi ripeti il giro",forza:[{sets:"1",kg:"—",reps:"20",rest:"60s",tipo:"volume"},{sets:"1",kg:"—",reps:"20",rest:"60s",tipo:"volume"}]},

    {name:"CARDIO FINALE", sets:0, reps:"—", rest:"—", note:"Dopo la sessione di forza"},

    {name:"Corsa Leggera",
      sets:1, reps:"20 min", rest:"—", note:"Ritmo fondo lento · conversazione facile · circa 6:30-7:00/km",
      forza:[{sets:"1",kg:"—",reps:"20 min",rest:"—",tipo:"volume"}]
    },

  ]},

  // ── SCHEDA C · SPALLE + CORE ─────────────────────────────────────────────────
  { id:34, name:"Scheda C · Spalle + Core", client:"Luigi Martinelli", clientId:5, weeks:12, exercises:8, level:"Elite", color:"#A29BFE", workout:[
    {name:"SPALLE · FORZA + VOLUME", sets:0, reps:"—", rest:"—", note:"Rec. 90s"},
    {name:"Military Press",   sets:4, reps:"8",  rest:"90s", note:"30kg · forza base deltoide anteriore",
      forza:[{kg:"30",reps:"8",rest:"90s",tipo:"forza"},{kg:"30",reps:"8",rest:"90s",tipo:"forza"},{kg:"30",reps:"8",rest:"90s",tipo:"forza"},{kg:"30",reps:"8",rest:"90s",tipo:"forza"}]},
    {name:"Alzate Laterali",  sets:3, reps:"12", rest:"60s", note:"10kg per manubrio · deltoide laterale",
      forza:[{kg:"10+10",reps:"12",rest:"60s",tipo:"forza"},{kg:"10+10",reps:"12",rest:"60s",tipo:"forza"},{kg:"10+10",reps:"12",rest:"60s",tipo:"forza"}]},
    {name:"Face Pull",        sets:3, reps:"15", rest:"60s", note:"20kg · Ercolino · deltoide posteriore + cuffia rotatori",
      forza:[{kg:"20",reps:"15",rest:"60s",tipo:"forza"},{kg:"20",reps:"15",rest:"60s",tipo:"forza"},{kg:"20",reps:"15",rest:"60s",tipo:"forza"}]},
    {name:"Arnold Press",     sets:3, reps:"10", rest:"60s", note:"14kg per manubrio · tutti e tre i capi del deltoide",
      forza:[{kg:"14+14",reps:"10",rest:"60s",tipo:"forza"},{kg:"14+14",reps:"10",rest:"60s",tipo:"forza"},{kg:"14+14",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"CORE · CIRCUITO 3 GIRI", sets:0, reps:"—", rest:"—", note:"Rec. 60s tra esercizi · 90s tra i giri"},
    {name:"Plank",              sets:3, reps:"45s", rest:"60s", note:"Isometrico · core totale",
      forza:[{kg:"—",reps:"45s",rest:"60s",tipo:"volume"},{kg:"—",reps:"45s",rest:"60s",tipo:"volume"},{kg:"—",reps:"45s",rest:"60s",tipo:"volume"}]},
    {name:"Crunch",             sets:3, reps:"20",  rest:"60s", note:"Contrazione addominale",
      forza:[{kg:"—",reps:"20",rest:"60s",tipo:"volume"},{kg:"—",reps:"20",rest:"60s",tipo:"volume"},{kg:"—",reps:"20",rest:"60s",tipo:"volume"}]},
    {name:"Alzate Gambe",       sets:3, reps:"15",  rest:"60s", note:"Core basso · gambe tese",
      forza:[{kg:"—",reps:"15",rest:"60s",tipo:"volume"},{kg:"—",reps:"15",rest:"60s",tipo:"volume"},{kg:"—",reps:"15",rest:"60s",tipo:"volume"}]},
    {name:"Russian Twist",      sets:3, reps:"20alt.", rest:"60s", note:"5kg disco · obliqui",
      forza:[{kg:"5",reps:"20alt.",rest:"60s",tipo:"volume"},{kg:"5",reps:"20alt.",rest:"60s",tipo:"volume"},{kg:"5",reps:"20alt.",rest:"60s",tipo:"volume"}]},
  ]},

  { id:35, name:"Scheda C · Spalle + Core", client:"Michele Bortolotti", clientId:6, weeks:12, exercises:8, level:"Intermedio", color:"#A29BFE", workout:[
    {name:"SPALLE · FORZA + VOLUME", sets:0, reps:"—", rest:"—", note:"Rec. 90s"},
    {name:"Military Press",   sets:4, reps:"8",  rest:"90s", note:"35kg · forza base deltoide anteriore",
      forza:[{kg:"35",reps:"8",rest:"90s",tipo:"forza"},{kg:"35",reps:"8",rest:"90s",tipo:"forza"},{kg:"35",reps:"8",rest:"90s",tipo:"forza"},{kg:"35",reps:"8",rest:"90s",tipo:"forza"}]},
    {name:"Alzate Laterali",  sets:3, reps:"12", rest:"60s", note:"12kg per manubrio",
      forza:[{kg:"12+12",reps:"12",rest:"60s",tipo:"forza"},{kg:"12+12",reps:"12",rest:"60s",tipo:"forza"},{kg:"12+12",reps:"12",rest:"60s",tipo:"forza"}]},
    {name:"Face Pull",        sets:3, reps:"15", rest:"60s", note:"25kg · Ercolino · cuffia rotatori",
      forza:[{kg:"25",reps:"15",rest:"60s",tipo:"forza"},{kg:"25",reps:"15",rest:"60s",tipo:"forza"},{kg:"25",reps:"15",rest:"60s",tipo:"forza"}]},
    {name:"Arnold Press",     sets:3, reps:"10", rest:"60s", note:"16kg per manubrio",
      forza:[{kg:"16+16",reps:"10",rest:"60s",tipo:"forza"},{kg:"16+16",reps:"10",rest:"60s",tipo:"forza"},{kg:"16+16",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"CORE · CIRCUITO 3 GIRI", sets:0, reps:"—", rest:"—", note:"Rec. 60s tra esercizi · 90s tra i giri"},
    {name:"Plank",              sets:3, reps:"45s",   rest:"60s", note:"Isometrico",
      forza:[{kg:"—",reps:"45s",rest:"60s",tipo:"volume"},{kg:"—",reps:"45s",rest:"60s",tipo:"volume"},{kg:"—",reps:"45s",rest:"60s",tipo:"volume"}]},
    {name:"Crunch",             sets:3, reps:"20",    rest:"60s", note:"",
      forza:[{kg:"—",reps:"20",rest:"60s",tipo:"volume"},{kg:"—",reps:"20",rest:"60s",tipo:"volume"},{kg:"—",reps:"20",rest:"60s",tipo:"volume"}]},
    {name:"Alzate Gambe",       sets:3, reps:"15",    rest:"60s", note:"Core basso",
      forza:[{kg:"—",reps:"15",rest:"60s",tipo:"volume"},{kg:"—",reps:"15",rest:"60s",tipo:"volume"},{kg:"—",reps:"15",rest:"60s",tipo:"volume"}]},
    {name:"Russian Twist",      sets:3, reps:"20alt.", rest:"60s", note:"8kg disco",
      forza:[{kg:"8",reps:"20alt.",rest:"60s",tipo:"volume"},{kg:"8",reps:"20alt.",rest:"60s",tipo:"volume"},{kg:"8",reps:"20alt.",rest:"60s",tipo:"volume"}]},
  ]},

  { id:36, name:"Scheda C · Spalle + Core", client:"Battista Bellini", clientId:24, weeks:12, exercises:8, level:"Intermedio", color:"#A29BFE", workout:[
    {name:"SPALLE · FORZA + VOLUME", sets:0, reps:"—", rest:"—", note:"Rec. 90s"},
    {name:"Military Press",   sets:4, reps:"8",  rest:"90s", note:"35kg",
      forza:[{kg:"35",reps:"8",rest:"90s",tipo:"forza"},{kg:"35",reps:"8",rest:"90s",tipo:"forza"},{kg:"35",reps:"8",rest:"90s",tipo:"forza"},{kg:"35",reps:"8",rest:"90s",tipo:"forza"}]},
    {name:"Alzate Laterali",  sets:3, reps:"12", rest:"60s", note:"12kg per manubrio",
      forza:[{kg:"12+12",reps:"12",rest:"60s",tipo:"forza"},{kg:"12+12",reps:"12",rest:"60s",tipo:"forza"},{kg:"12+12",reps:"12",rest:"60s",tipo:"forza"}]},
    {name:"Face Pull",        sets:3, reps:"15", rest:"60s", note:"25kg · Ercolino",
      forza:[{kg:"25",reps:"15",rest:"60s",tipo:"forza"},{kg:"25",reps:"15",rest:"60s",tipo:"forza"},{kg:"25",reps:"15",rest:"60s",tipo:"forza"}]},
    {name:"Arnold Press",     sets:3, reps:"10", rest:"60s", note:"16kg per manubrio",
      forza:[{kg:"16+16",reps:"10",rest:"60s",tipo:"forza"},{kg:"16+16",reps:"10",rest:"60s",tipo:"forza"},{kg:"16+16",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"CORE · CIRCUITO 3 GIRI", sets:0, reps:"—", rest:"—", note:"Rec. 60s tra esercizi · 90s tra i giri"},
    {name:"Plank",              sets:3, reps:"45s",   rest:"60s", note:"Isometrico",
      forza:[{kg:"—",reps:"45s",rest:"60s",tipo:"volume"},{kg:"—",reps:"45s",rest:"60s",tipo:"volume"},{kg:"—",reps:"45s",rest:"60s",tipo:"volume"}]},
    {name:"Crunch",             sets:3, reps:"20",    rest:"60s", note:"",
      forza:[{kg:"—",reps:"20",rest:"60s",tipo:"volume"},{kg:"—",reps:"20",rest:"60s",tipo:"volume"},{kg:"—",reps:"20",rest:"60s",tipo:"volume"}]},
    {name:"Alzate Gambe",       sets:3, reps:"15",    rest:"60s", note:"Core basso",
      forza:[{kg:"—",reps:"15",rest:"60s",tipo:"volume"},{kg:"—",reps:"15",rest:"60s",tipo:"volume"},{kg:"—",reps:"15",rest:"60s",tipo:"volume"}]},
    {name:"Russian Twist",      sets:3, reps:"20alt.", rest:"60s", note:"8kg disco",
      forza:[{kg:"8",reps:"20alt.",rest:"60s",tipo:"volume"},{kg:"8",reps:"20alt.",rest:"60s",tipo:"volume"},{kg:"8",reps:"20alt.",rest:"60s",tipo:"volume"}]},
  ]},
  { id:29, name:"Corso Venerdì · Total Body", client:"Nicole", clientId:18, weeks:12, exercises:10, level:"Intermedio", color:"#FF9F43", workout:[
    {name:"GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Squat",               sets:4, reps:"10", rest:"60s", note:"40kg · bilanciere", forza:[{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Stacco da Terra",     sets:4, reps:"10", rest:"60s", note:"54kg", forza:[{kg:"54",reps:"10",rest:"60s",tipo:"forza"},{kg:"54",reps:"10",rest:"60s",tipo:"forza"},{kg:"54",reps:"10",rest:"60s",tipo:"forza"},{kg:"54",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Hip Thrust",          sets:4, reps:"10", rest:"60s", note:"64kg", forza:[{kg:"64",reps:"10",rest:"60s",tipo:"forza"},{kg:"64",reps:"10",rest:"60s",tipo:"forza"},{kg:"64",reps:"10",rest:"60s",tipo:"forza"},{kg:"64",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Pressa",              sets:4, reps:"10", rest:"60s", note:"50kg", forza:[{kg:"50",reps:"10",rest:"60s",tipo:"forza"},{kg:"50",reps:"10",rest:"60s",tipo:"forza"},{kg:"50",reps:"10",rest:"60s",tipo:"forza"},{kg:"50",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"COSCE + CORE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Adduttore",           sets:4, reps:"10", rest:"60s", note:"30kg", forza:[{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Abduttore",           sets:4, reps:"10", rest:"60s", note:"35kg", forza:[{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Estensioni su Palla", sets:4, reps:"15", rest:"60s", note:"Corpo libero · core", forza:[{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"}]},
    {name:"Plank",               sets:4, reps:"30s", rest:"60s", note:"30 secondi", forza:[{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"}]},
    {name:"BRACCIA · SUPERSERIE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Curl Bicipiti",       sets:4, reps:"10", rest:"60s", note:"6kg · superserie con Dip", superserie:"SS-A", forza:[{kg:"6",reps:"10",rest:"60s",tipo:"forza"},{kg:"6",reps:"10",rest:"60s",tipo:"forza"},{kg:"6",reps:"10",rest:"60s",tipo:"forza"},{kg:"6",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Dip Corpo Libero",    sets:4, reps:"10", rest:"60s", note:"c.l. · superserie con Curl", superserie:"SS-A", forza:[{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"}]},
  ]},

  { id:30, name:"Corso Venerdì · Total Body", client:"Flora", clientId:19, weeks:12, exercises:10, level:"Intermedio", color:"#2ED573", workout:[
    {name:"GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Squat",               sets:4, reps:"10", rest:"60s", note:"40kg", forza:[{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Stacco da Terra",     sets:4, reps:"10", rest:"60s", note:"40kg", forza:[{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Hip Thrust",          sets:4, reps:"10", rest:"60s", note:"40kg", forza:[{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Pressa",              sets:4, reps:"10", rest:"60s", note:"50kg", forza:[{kg:"50",reps:"10",rest:"60s",tipo:"forza"},{kg:"50",reps:"10",rest:"60s",tipo:"forza"},{kg:"50",reps:"10",rest:"60s",tipo:"forza"},{kg:"50",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"COSCE + CORE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Adduttore",           sets:4, reps:"10", rest:"60s", note:"30kg", forza:[{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Abduttore",           sets:4, reps:"10", rest:"60s", note:"35kg", forza:[{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Estensioni su Palla", sets:4, reps:"15", rest:"60s", note:"Corpo libero", forza:[{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"}]},
    {name:"Plank",               sets:4, reps:"30s", rest:"60s", note:"30 secondi", forza:[{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"}]},
    {name:"BRACCIA · SUPERSERIE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Curl Bicipiti",       sets:4, reps:"10", rest:"60s", note:"7.5kg · superserie con Dip", superserie:"SS-A", forza:[{kg:"7.5",reps:"10",rest:"60s",tipo:"forza"},{kg:"7.5",reps:"10",rest:"60s",tipo:"forza"},{kg:"7.5",reps:"10",rest:"60s",tipo:"forza"},{kg:"7.5",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Dip Corpo Libero",    sets:4, reps:"10", rest:"60s", note:"c.l. · superserie con Curl", superserie:"SS-A", forza:[{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"}]},
  ]},

  { id:31, name:"Corso Venerdì · Total Body", client:"Flora 2", clientId:20, weeks:12, exercises:10, level:"Intermedio", color:"#A29BFE", workout:[
    {name:"GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Squat",               sets:4, reps:"10", rest:"60s", note:"40kg", forza:[{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Stacco da Terra",     sets:4, reps:"10", rest:"60s", note:"40kg", forza:[{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Hip Thrust",          sets:4, reps:"10", rest:"60s", note:"40kg", forza:[{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"},{kg:"40",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Pressa",              sets:4, reps:"10", rest:"60s", note:"50kg", forza:[{kg:"50",reps:"10",rest:"60s",tipo:"forza"},{kg:"50",reps:"10",rest:"60s",tipo:"forza"},{kg:"50",reps:"10",rest:"60s",tipo:"forza"},{kg:"50",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"COSCE + CORE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Adduttore",           sets:4, reps:"10", rest:"60s", note:"30kg", forza:[{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Abduttore",           sets:4, reps:"10", rest:"60s", note:"35kg", forza:[{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Estensioni su Palla", sets:4, reps:"15", rest:"60s", note:"Corpo libero", forza:[{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"}]},
    {name:"Plank",               sets:4, reps:"30s", rest:"60s", note:"30 secondi", forza:[{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"}]},
    {name:"BRACCIA · SUPERSERIE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Curl Bicipiti",       sets:4, reps:"10", rest:"60s", note:"6kg · superserie con Dip", superserie:"SS-A", forza:[{kg:"6",reps:"10",rest:"60s",tipo:"forza"},{kg:"6",reps:"10",rest:"60s",tipo:"forza"},{kg:"6",reps:"10",rest:"60s",tipo:"forza"},{kg:"6",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Dip Corpo Libero",    sets:4, reps:"10", rest:"60s", note:"c.l. · superserie con Curl", superserie:"SS-A", forza:[{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"}]},
  ]},

  { id:32, name:"Corso Venerdì · Total Body", client:"Valentina", clientId:17, weeks:12, exercises:10, level:"Intermedio", color:"#FF6B9D", workout:[
    {name:"GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Squat",               sets:4, reps:"10", rest:"60s", note:"20kg", forza:[{kg:"20",reps:"10",rest:"60s",tipo:"forza"},{kg:"20",reps:"10",rest:"60s",tipo:"forza"},{kg:"20",reps:"10",rest:"60s",tipo:"forza"},{kg:"20",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Stacco da Terra",     sets:4, reps:"10", rest:"60s", note:"20kg", forza:[{kg:"20",reps:"10",rest:"60s",tipo:"forza"},{kg:"20",reps:"10",rest:"60s",tipo:"forza"},{kg:"20",reps:"10",rest:"60s",tipo:"forza"},{kg:"20",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Hip Thrust",          sets:4, reps:"10", rest:"60s", note:"10kg", forza:[{kg:"10",reps:"10",rest:"60s",tipo:"forza"},{kg:"10",reps:"10",rest:"60s",tipo:"forza"},{kg:"10",reps:"10",rest:"60s",tipo:"forza"},{kg:"10",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Pressa",              sets:4, reps:"10", rest:"60s", note:"30kg", forza:[{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"COSCE + CORE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Adduttore",           sets:4, reps:"10", rest:"60s", note:"30kg", forza:[{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"},{kg:"30",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Abduttore",           sets:4, reps:"10", rest:"60s", note:"35kg", forza:[{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"},{kg:"35",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Estensioni su Palla", sets:4, reps:"15", rest:"60s", note:"Corpo libero", forza:[{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"15",rest:"60s",tipo:"volume"}]},
    {name:"Plank",               sets:4, reps:"30s", rest:"60s", note:"30 secondi", forza:[{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"},{kg:"—",reps:"30s",rest:"60s",tipo:"volume"}]},
    {name:"BRACCIA · SUPERSERIE", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Curl Bicipiti",       sets:4, reps:"10", rest:"60s", note:"5kg · superserie con Dip", superserie:"SS-A", forza:[{kg:"5",reps:"10",rest:"60s",tipo:"forza"},{kg:"5",reps:"10",rest:"60s",tipo:"forza"},{kg:"5",reps:"10",rest:"60s",tipo:"forza"},{kg:"5",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Dip Corpo Libero",    sets:4, reps:"10", rest:"60s", note:"c.l. · superserie con Curl", superserie:"SS-A", forza:[{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"60s",tipo:"volume"}]},
  ]},

  // ── SIMONE COMINARDI ─────────────────────────────────────────────────────────
  { id:33, name:"Scheda Lunedì · Circuiti", client:"Simone Cominardi", clientId:12, weeks:12, exercises:10, level:"Intermedio", color:"#FF6B9D", workout:[
    {name:"CIRCUITO 1 · 4 GIRI", sets:0, reps:"—", rest:"—", note:"Rec. 90s tra esercizi · 2 min tra i giri"},
    {name:"Panca Inclinata con Manubri", sets:4, reps:"10", rest:"90s", note:"15kg per manubrio",
      forza:[{kg:"15+15",reps:"10",rest:"90s",tipo:"forza"},{kg:"15+15",reps:"10",rest:"90s",tipo:"forza"},{kg:"15+15",reps:"10",rest:"90s",tipo:"forza"},{kg:"15+15",reps:"10",rest:"90s",tipo:"forza"}]},
    {name:"Affondi con Manubri", sets:4, reps:"12 alt.", rest:"90s", note:"6kg per manubrio · alternato",
      forza:[{kg:"6+6",reps:"12 alt.",rest:"90s",tipo:"forza"},{kg:"6+6",reps:"12 alt.",rest:"90s",tipo:"forza"},{kg:"6+6",reps:"12 alt.",rest:"90s",tipo:"forza"},{kg:"6+6",reps:"12 alt.",rest:"90s",tipo:"forza"}]},
    {name:"TRX Row", sets:4, reps:"10", rest:"90s", note:"Corpo libero · contrazione scapole",
      forza:[{kg:"c.l.",reps:"10",rest:"90s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"90s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"90s",tipo:"volume"},{kg:"c.l.",reps:"10",rest:"90s",tipo:"volume"}]},
    {name:"CIRCUITO 2 · 3 GIRI", sets:0, reps:"—", rest:"—", note:"Rec. 90s tra esercizi · 2 min tra i giri"},
    {name:"Squat Isometrico", sets:3, reps:"60s", rest:"90s", note:"60 secondi · schiena al muro · coscia parallela",
      forza:[{kg:"—",reps:"60s",rest:"90s",tipo:"volume"},{kg:"—",reps:"60s",rest:"90s",tipo:"volume"},{kg:"—",reps:"60s",rest:"90s",tipo:"volume"}]},
    {name:"Push Up con Carico", sets:3, reps:"15", rest:"90s", note:"10kg disco sulla schiena",
      forza:[{kg:"10",reps:"15",rest:"90s",tipo:"forza"},{kg:"10",reps:"15",rest:"90s",tipo:"forza"},{kg:"10",reps:"15",rest:"90s",tipo:"forza"}]},
    {name:"Rematore con Manubri", sets:3, reps:"10", rest:"90s", note:"15kg per manubrio",
      forza:[{kg:"15+15",reps:"10",rest:"90s",tipo:"forza"},{kg:"15+15",reps:"10",rest:"90s",tipo:"forza"},{kg:"15+15",reps:"10",rest:"90s",tipo:"forza"}]},
    {name:"CIRCUITO 3 · CORE · 3 GIRI", sets:0, reps:"—", rest:"—", note:"Rec. 90s tra esercizi · 2 min tra i giri"},
    {name:"Plank + Estensioni Gamba Tesa", sets:3, reps:"1min+20/g", rest:"90s", note:"Plank 1 min → subito 20 estensioni per gamba", superserie:"SS-A",
      forza:[{kg:"—",reps:"1min+20/g",rest:"90s",tipo:"volume"},{kg:"—",reps:"1min+20/g",rest:"90s",tipo:"volume"},{kg:"—",reps:"1min+20/g",rest:"90s",tipo:"volume"}]},
    {name:"Crunch + Alzate del Bacino", sets:3, reps:"40+20", rest:"90s", note:"40 crunch → subito 20 alzate bacino", superserie:"SS-B",
      forza:[{kg:"—",reps:"40+20",rest:"90s",tipo:"volume"},{kg:"—",reps:"40+20",rest:"90s",tipo:"volume"},{kg:"—",reps:"40+20",rest:"90s",tipo:"volume"}]},
    {name:"Tocco al Tallone", sets:3, reps:"30", rest:"90s", note:"15 per lato · obliqui",
      forza:[{kg:"—",reps:"30",rest:"90s",tipo:"volume"},{kg:"—",reps:"30",rest:"90s",tipo:"volume"},{kg:"—",reps:"30",rest:"90s",tipo:"volume"}]},
  ]},

  { id:19, name:"Scheda A · Parte Alta", client:"Paolo Bonetti", clientId:11, weeks:12, exercises:4, level:"Elite", color:"#E8FF47", workout:[
    {name:"— BLOCCO A · FORZA —", sets:0, reps:"—", rest:"—", note:"Agonista / Antagonista · Superserie"},
    {name:"Panca Piana",             sets:5, reps:"4",  rest:"120s", note:"Superserie con Lat Machine", warmup:[{kg:"40kg",reps:"10"},{kg:"60kg",reps:"10"},{kg:"70kg",reps:"10"}], forza:[{kg:"80kg",reps:"4",rest:"120s",tipo:"forza"},{kg:"80kg",reps:"4",rest:"120s",tipo:"forza"},{kg:"80kg",reps:"4",rest:"120s",tipo:"forza"},{kg:"80kg",reps:"4",rest:"120s",tipo:"forza"},{kg:"80kg",reps:"4",rest:"120s",tipo:"forza"}]},
    {name:"Lat Machine",             sets:5, reps:"4",  rest:"120s", note:"Superserie con Panca Piana", warmup:[{kg:"40kg",reps:"10"},{kg:"60kg",reps:"10"},{kg:"70kg",reps:"10"}], forza:[{kg:"80kg",reps:"4",rest:"120s",tipo:"forza"},{kg:"80kg",reps:"4",rest:"120s",tipo:"forza"},{kg:"80kg",reps:"4",rest:"120s",tipo:"forza"},{kg:"80kg",reps:"4",rest:"120s",tipo:"forza"},{kg:"80kg",reps:"4",rest:"120s",tipo:"forza"}]},
    {name:"Stacco da Terra",         sets:5, reps:"10", rest:"120s", note:"Superserie con Rematore",   warmup:[{kg:"30kg",reps:"10"},{kg:"40kg",reps:"10"},{kg:"50kg",reps:"10"}], forza:[{kg:"60kg",reps:"10",rest:"120s",tipo:"forza"},{kg:"60kg",reps:"10",rest:"120s",tipo:"forza"},{kg:"60kg",reps:"10",rest:"120s",tipo:"forza"},{kg:"60kg",reps:"10",rest:"120s",tipo:"forza"},{kg:"60kg",reps:"10",rest:"120s",tipo:"forza"}]},
    {name:"Rematore con Bilanciere", sets:5, reps:"10", rest:"120s", note:"Superserie con Stacco",     warmup:[{kg:"20kg",reps:"10"},{kg:"30kg",reps:"10"},{kg:"35kg",reps:"10"}], forza:[{kg:"40kg",reps:"10",rest:"120s",tipo:"forza"},{kg:"40kg",reps:"10",rest:"120s",tipo:"forza"},{kg:"40kg",reps:"10",rest:"120s",tipo:"forza"},{kg:"40kg",reps:"10",rest:"120s",tipo:"forza"},{kg:"40kg",reps:"10",rest:"120s",tipo:"forza"}]},
    {name:"— BLOCCO B · VOLUME —", sets:0, reps:"—", rest:"—", note:"Agonista / Antagonista · Superserie"},
    {name:"Push Up con Disco",       sets:4, reps:"15", rest:"90s", note:"Disco 10kg · Superserie con Trazioni", forza:[{kg:"10kg",reps:"15",rest:"90s",tipo:"volume"},{kg:"10kg",reps:"15",rest:"90s",tipo:"volume"},{kg:"10kg",reps:"15",rest:"90s",tipo:"volume"},{kg:"10kg",reps:"15",rest:"90s",tipo:"volume"}]},
    {name:"Trazioni Corpo Libero",   sets:4, reps:"10", rest:"90s", note:"Superserie con Push Up",               forza:[{kg:"corpo lib.",reps:"10",rest:"90s",tipo:"volume"},{kg:"corpo lib.",reps:"10",rest:"90s",tipo:"volume"},{kg:"corpo lib.",reps:"10",rest:"90s",tipo:"volume"},{kg:"corpo lib.",reps:"10",rest:"90s",tipo:"volume"}]},
    {name:"TRX Row",                 sets:3, reps:"12", rest:"60s", note:"Focalizza contrazione scapole",        forza:[{kg:"—",reps:"12",rest:"60s",tipo:"volume"},{kg:"—",reps:"12",rest:"60s",tipo:"volume"},{kg:"—",reps:"12",rest:"60s",tipo:"volume"}]},
  ]},

  { id:20, name:"Scheda B · Gambe + Braccia", client:"Paolo Bonetti", clientId:11, weeks:12, exercises:7, level:"Elite", color:"#A8E6CF", workout:[
    {name:"GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 90s"},
    {name:"Squat con Bilanciere",     sets:3, reps:"8",  rest:"90s", note:"Carico pesante · esecuzione controllata", warmup:[{sets:"1",kg:"40",reps:"10",rest:"60s"},{sets:"1",kg:"55",reps:"6",rest:"60s"}], forza:[{sets:"1",kg:"70",reps:"8",rest:"90s",tipo:"forza"},{sets:"1",kg:"70",reps:"8",rest:"90s",tipo:"forza"},{sets:"1",kg:"70",reps:"8",rest:"90s",tipo:"forza"}]},
    {name:"Affondi Alternati",        sets:3, reps:"20 alt.", rest:"90s", note:"35kg · 10 rip per gamba", forza:[{sets:"1",kg:"35",reps:"20 alt.",rest:"90s",tipo:"forza"},{sets:"1",kg:"35",reps:"20 alt.",rest:"90s",tipo:"forza"},{sets:"1",kg:"35",reps:"20 alt.",rest:"90s",tipo:"forza"}]},
    {name:"Bulgarian Split Squat",    sets:3, reps:"8/gamba", rest:"90s", note:"30kg · piede su panca", forza:[{sets:"1",kg:"30",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"30",reps:"8/gamba",rest:"90s",tipo:"forza"},{sets:"1",kg:"30",reps:"8/gamba",rest:"90s",tipo:"forza"}]},
    {name:"BRACCIA · CIRCUITO", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Curl Classico con Bilanciere", sets:3, reps:"10", rest:"60s", note:"30kg", forza:[{sets:"1",kg:"30",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"30",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"30",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Curl con Manubri",         sets:3, reps:"10", rest:"60s", note:"15kg", forza:[{sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"15",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Tricep Pushdown al Cavo",  sets:3, reps:"10", rest:"60s", note:"25kg", forza:[{sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"25",reps:"10",rest:"60s",tipo:"forza"}]},
    {name:"Dip alle Parallele",       sets:3, reps:"10", rest:"60s", note:"Corpo libero", forza:[{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10",rest:"60s",tipo:"forza"}]},
  ]},

  { id:13, name:"Scheda Venerdì · Circuito", client:"Alessandra Inverardi", clientId:10, weeks:12, exercises:12, level:"Intermedio", color:"#FF6B6B", workout:[

    {name:"CIRCUITO A · 4 GIRI", sets:0, reps:"—", rest:"—", note:"30s recupero dopo ogni esercizio · 1 min recupero tra i giri"},

    {name:"Jumping Jack",
      sets:4, reps:"40 sec", rest:"30s", note:"4 giri · cardio di attivazione",
      forza:[{sets:"1",kg:"—",reps:"40s",rest:"30s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"30s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"30s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"30s",tipo:"volume"}]
    },

    {name:"Lat Machine",
      sets:4, reps:"10", rest:"30s", note:"25kg · 4 giri",
      forza:[{sets:"1",kg:"25",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"25",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"25",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"25",reps:"10",rest:"30s",tipo:"forza"}]
    },

    {name:"Curl Bicipiti con Manubri",
      sets:4, reps:"10", rest:"30s", note:"5kg per manubrio · 4 giri",
      forza:[{sets:"1",kg:"5",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"5",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"5",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"5",reps:"10",rest:"30s",tipo:"forza"}]
    },

    {name:"Squat con Bilanciere",
      sets:4, reps:"10", rest:"60s", note:"20kg · 4 giri · 60s rec. a fine giro poi ricomincia",
      forza:[{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"20",reps:"10",rest:"60s",tipo:"forza"}]
    },

    {name:"SESSIONE ADDOMINALI", sets:0, reps:"—", rest:"—", note:"Nessun recupero tra gli esercizi · 1 min dopo il circuito addomi"},

    {name:"Plank",
      sets:1, reps:"60s", rest:"—", note:"1 minuto · isometrico",
      forza:[{sets:"1",kg:"—",reps:"60s",rest:"—",tipo:"volume"}]
    },

    {name:"Estensioni Gamba Tesa",
      sets:1, reps:"15/gamba", rest:"—", note:"Senza recupero",
      forza:[{sets:"1",kg:"—",reps:"15/gamba",rest:"—",tipo:"volume"}]
    },

    {name:"Crunch",
      sets:1, reps:"15", rest:"—", note:"Senza recupero",
      forza:[{sets:"1",kg:"—",reps:"15",rest:"—",tipo:"volume"}]
    },

    {name:"Alzate del Bacino",
      sets:1, reps:"15", rest:"—", note:"Senza recupero",
      forza:[{sets:"1",kg:"—",reps:"15",rest:"—",tipo:"volume"}]
    },

    {name:"Tocco al Tallone",
      sets:1, reps:"20", rest:"—", note:"10 per lato · senza recupero",
      forza:[{sets:"1",kg:"—",reps:"20",rest:"—",tipo:"volume"}]
    },

    {name:"Alzata del Bacino Isometrica",
      sets:1, reps:"30s", rest:"60s", note:"Isometrica · 60s recupero poi circuito B",
      forza:[{sets:"1",kg:"—",reps:"30s",rest:"60s",tipo:"volume"}]
    },

    {name:"CIRCUITO B · 4 GIRI", sets:0, reps:"—", rest:"—", note:"30s rec. dopo ogni esercizio · 20s tra le gambe sulla box"},

    {name:"Salto con la Corda",
      sets:4, reps:"40s", rest:"30s", note:"4 giri · cardio",
      forza:[{sets:"1",kg:"—",reps:"40s",rest:"30s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"30s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"30s",tipo:"volume"},{sets:"1",kg:"—",reps:"40s",rest:"30s",tipo:"volume"}]
    },

    {name:"Panca Inclinata con Manubri",
      sets:4, reps:"10", rest:"30s", note:"6+6kg · 4 giri",
      forza:[{sets:"1",kg:"6+6",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"10",rest:"30s",tipo:"forza"},{sets:"1",kg:"6+6",reps:"10",rest:"30s",tipo:"forza"}]
    },

    {name:"Salita sulla Box Monogamba",
      sets:4, reps:"10/gamba", rest:"20s", note:"20s tra le gambe · 60s a fine giro poi ricomincia",
      forza:[{sets:"1",kg:"—",reps:"10/gamba",rest:"20s",tipo:"volume"},{sets:"1",kg:"—",reps:"10/gamba",rest:"20s",tipo:"volume"},{sets:"1",kg:"—",reps:"10/gamba",rest:"20s",tipo:"volume"},{sets:"1",kg:"—",reps:"10/gamba",rest:"20s",tipo:"volume"}]
    },

    {name:"SESSIONE ADDOMINALI · RIPETIZIONE", sets:0, reps:"—", rest:"—", note:"Stesso circuito addomi — nessun recupero tra gli esercizi"},

    {name:"Plank",
      sets:1, reps:"60s", rest:"—", note:"1 minuto",
      forza:[{sets:"1",kg:"—",reps:"60s",rest:"—",tipo:"volume"}]
    },

    {name:"Estensioni Gamba Tesa",
      sets:1, reps:"15/gamba", rest:"—", note:"Senza recupero",
      forza:[{sets:"1",kg:"—",reps:"15/gamba",rest:"—",tipo:"volume"}]
    },

    {name:"Crunch",
      sets:1, reps:"15", rest:"—", note:"Senza recupero",
      forza:[{sets:"1",kg:"—",reps:"15",rest:"—",tipo:"volume"}]
    },

    {name:"Alzate del Bacino",
      sets:1, reps:"15", rest:"—", note:"Senza recupero",
      forza:[{sets:"1",kg:"—",reps:"15",rest:"—",tipo:"volume"}]
    },

    {name:"Tocco al Tallone",
      sets:1, reps:"20", rest:"—", note:"10 per lato",
      forza:[{sets:"1",kg:"—",reps:"20",rest:"—",tipo:"volume"}]
    },

    {name:"Alzata del Bacino Isometrica",
      sets:1, reps:"30s", rest:"—", note:"Fine sessione",
      forza:[{sets:"1",kg:"—",reps:"30s",rest:"—",tipo:"volume"}]
    },

  ]},

  { id:27, name:"Scheda Total Body", client:"Paolo Bonetti", clientId:11, weeks:12, exercises:6, level:"Intermedio", color:"#74B9FF", workout:[
    {name:"GAMBE · FORZA", sets:0, reps:"—", rest:"—", note:"Rec. 90s"},
    {name:"Squat con Bilanciere", sets:6, reps:"varie", rest:"90s", note:"Avvic. 2×10@30kg → Forza 2×8@40kg + 2×6@46kg",
      warmup:[{sets:"1",kg:"30",reps:"10",rest:"90s"},{sets:"1",kg:"30",reps:"10",rest:"90s"}],
      forza:[{sets:"1",kg:"40",reps:"8",rest:"90s",tipo:"forza"},{sets:"1",kg:"40",reps:"8",rest:"90s",tipo:"forza"},{sets:"1",kg:"46",reps:"6",rest:"90s",tipo:"forza"},{sets:"1",kg:"46",reps:"6",rest:"90s",tipo:"forza"}]},
    {name:"Bulgarian Split Squat", sets:4, reps:"10/gamba", rest:"45s", note:"Corpo libero · piede su panca · rec. 45s",
      forza:[{sets:"1",kg:"corpo lib.",reps:"10/gamba",rest:"45s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10/gamba",rest:"45s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10/gamba",rest:"45s",tipo:"forza"},{sets:"1",kg:"corpo lib.",reps:"10/gamba",rest:"45s",tipo:"forza"}]},
    {name:"Leg Extension Monogamba", sets:4, reps:"10/gamba", rest:"60s", note:"25kg · 10 rip per gamba",
      forza:[{sets:"1",kg:"25",reps:"10/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"25",reps:"10/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"25",reps:"10/gamba",rest:"60s",tipo:"forza"},{sets:"1",kg:"25",reps:"10/gamba",rest:"60s",tipo:"forza"}]},
    {name:"PARTE ALTA · DORSO + PETTO", sets:0, reps:"—", rest:"—", note:"Rec. 60s"},
    {name:"Lat Machine", sets:4, reps:"8", rest:"60s", note:"8kg · 4 serie",
      forza:[{sets:"1",kg:"8",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"8",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"8",reps:"8",rest:"60s",tipo:"forza"},{sets:"1",kg:"8",reps:"8",rest:"60s",tipo:"forza"}]},
    {name:"Panca Piana", sets:6, reps:"varie", rest:"60s", note:"Avvic. 2×10@30kg → Forza 2×10@40kg + 2×6@46kg",
      warmup:[{sets:"1",kg:"30",reps:"10",rest:"60s"},{sets:"1",kg:"30",reps:"10",rest:"60s"}],
      forza:[{sets:"1",kg:"40",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"40",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"46",reps:"6",rest:"60s",tipo:"forza"},{sets:"1",kg:"46",reps:"6",rest:"60s",tipo:"forza"}]},
    {name:"Rematore con Manubri", sets:4, reps:"10", rest:"60s", note:"10kg per manubrio · 20kg totali",
      forza:[{sets:"1",kg:"10+10",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"10+10",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"10+10",reps:"10",rest:"60s",tipo:"forza"},{sets:"1",kg:"10+10",reps:"10",rest:"60s",tipo:"forza"}]},
  ]},
];

function useIsMobile() {
  const [m, setM] = useState(window.innerWidth < 768);
  useEffect(() => { const fn=()=>setM(window.innerWidth<768); window.addEventListener("resize",fn); return ()=>window.removeEventListener("resize",fn); }, []);
  return m;
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const allMonths = ["G","F","M","A","M","G","L","A","S","O","N","D"];
const getClientTag = (client, sessions) => {
  if (client.tag==="VIP") return "VIP";
  const hasSessions = sessions.some(s=>s.clientId===client.id);
  return hasSessions ? "Attivo" : "Nuovo";
};
const tagStyle = (type) => ({ fontSize:"10px", fontWeight:"700", letterSpacing:"1px", padding:"3px 8px", borderRadius:"6px", background:type==="VIP"?`${colors.accent}25`:type==="Nuovo"?`${colors.blue}25`:`${colors.success}20`, color:type==="VIP"?colors.accent:type==="Nuovo"?colors.blue:colors.success });
const avatarStyle = (accent=colors.accent, size=44) => ({ width:`${size}px`, height:`${size}px`, borderRadius:"12px", background:`${accent}22`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:"700", fontSize:`${Math.floor(size*0.3)}px`, color:accent, flexShrink:0 });
const card = { background:colors.card, borderRadius:"16px", padding:"16px", border:`1px solid ${colors.border}` };
const btnStyle = (v, color) => ({ padding:"9px 16px", borderRadius:"10px", border:v==="ghost"?`1px solid ${colors.border}`:"none", cursor:"pointer", fontWeight:"700", fontSize:"12px", background:v==="primary"?(color||colors.accent):v==="ghost"?"transparent":colors.surface, color:v==="primary"?(color?colors.text:colors.bg):colors.text, transition:"opacity 0.15s" });

// ─── MINI CHART ───────────────────────────────────────────────────────────────
function MiniChart({ data, color=colors.accent }) {
  const max=Math.max(...data), min=Math.min(...data), range=max-min||1, w=300, h=50;
  const pts=data.map((v,i)=>`${(i/(data.length-1))*w},${h-((v-min)/range)*h}`).join(" ");
  const gid=`g${color.replace(/[^a-z0-9]/gi,"")}`;
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.25"/><stop offset="100%" stopColor={color} stopOpacity="0"/></linearGradient></defs>
      <polyline points={`0,${h} ${pts} ${w},${h}`} fill={`url(#${gid})`} stroke="none"/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
}

function CircleProgress({ pct, size=60, color=colors.accent }) {
  const r=(size-8)/2, circ=2*Math.PI*r;
  return (
    <svg width={size} height={size}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={colors.border} strokeWidth="4"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="4" strokeDasharray={circ} strokeDashoffset={circ-(pct/100)*circ} strokeLinecap="round" transform={`rotate(-90 ${size/2} ${size/2})`}/>
      <text x={size/2} y={size/2+5} textAnchor="middle" fill={colors.text} fontSize="12" fontWeight="700">{pct}%</text>
    </svg>
  );
}

// ─── CASSA PAGE ───────────────────────────────────────────────────────────────
function CassaPage({ isMobile, clients, sessions, setSessions, setClients, onClientClick, appointments, setAppointments }) {
  const [showAdd, setShowAdd] = useState(false);
  const [newS, setNewS] = useState({ clientId:"", type:"", tariffa:50, fineMese:false });
  const [vistaTab, setVistaTab] = useState("mensile");
  const [expandedPagati, setExpandedPagati] = useState({});

  const togglePagati = (clientId) => setExpandedPagati(p=>({...p,[clientId]:!p[clientId]}));

  const meseCorr = new Date().getMonth();
  const annoCorr = new Date().getFullYear();
  const sessMese = sessions.filter(s=>{ const d=new Date(s.date); return d.getMonth()===meseCorr && d.getFullYear()===annoCorr && s.tariffa>0; });
  const totaleIncassato = sessMese.filter(s=>s.pagato).reduce((a,s)=>a+s.tariffa,0);
  const totaleDaIncassare = sessMese.filter(s=>!s.pagato).reduce((a,s)=>a+s.tariffa,0);

  // Riepilogo mensile
  const mesiLabels = ["Gen","Feb","Mar","Apr","Mag","Giu","Lug","Ago","Set","Ott","Nov","Dic"];
  const riepilogoMensile = (() => {
    const mappa = {};
    sessions.forEach(s => {
      if (!s.date) return;
      const d = new Date(s.date);
      if (isNaN(d)) return;
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!mappa[key]) mappa[key] = { year:d.getFullYear(), month:d.getMonth(), incassato:0, daIncassare:0, n:0 };
      if (s.pagato) mappa[key].incassato += s.tariffa;
      else mappa[key].daIncassare += s.tariffa;
      mappa[key].n++;
    });
    return Object.values(mappa).sort((a,b)=>b.year-a.year||b.month-a.month);
  })();

  // Per ogni cliente: sessioni non pagate + sessioni pagate
  const riepilogo = clients.map(c => {
    const pending = sessMese.filter(s=>s.clientId===c.id && !s.pagato);
    const pagati  = sessMese.filter(s=>s.clientId===c.id && s.pagato);
    const totale  = pending.reduce((a,s)=>a+s.tariffa,0);
    return { ...c, pending, pagati, totale };
  }).filter(c=>c.pending.length>0 || c.pagati.length>0);

  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const deleteSession = (id) => {
    const s = sessions.find(x=>x.id===id);
    setSessions(prev=>prev.filter(x=>x.id!==id));
    if (s) {
      // Rimuovi appuntamento corrispondente in agenda
      setAppointments(prev=>prev.filter(a=>!(a.clientId===s.clientId && a.date===s.date)));
      // Aggiorna contatore sessioni cliente
      setClients(prev=>prev.map(c=>c.id===s.clientId?{...c, sessions:Math.max((c.sessions||1)-1,0)}:c));
    }
    setConfirmDeleteId(null);
  };

  const saldaCliente = (clientId) => {
    const oggi = new Date().toISOString().slice(0,10);
    setSessions(prev=>prev.map(s=>s.clientId===clientId&&!s.pagato?{...s,pagato:true,fineMese:false,dataPagamento:oggi}:s));
  };

  const addSession = () => {
    if (!newS.clientId || !newS.type) return;
    const clientId = parseInt(newS.clientId);
    const oggi = new Date();
    const months = ["Gen","Feb","Mar","Apr","Mag","Giu","Lug","Ago","Set","Ott","Nov","Dic"];
    const dateLabel = `${oggi.getDate()} ${months[oggi.getMonth()]}`;
    const dateStr = oggi.toISOString().slice(0,10);
    setSessions(prev=>[...prev, {
      id: Date.now(), clientId,
      date: dateStr, type:newS.type, tariffa:newS.tariffa,
      pagato:!newS.fineMese, fineMese:newS.fineMese, note:""
    }]);
    // Aggiorna storico e contatore cliente
    setClients(prev=>prev.map(c=>c.id===clientId?{
      ...c,
      sessions:(c.sessions||0)+1,
      history:[{date:dateLabel, type:newS.type, duration:"60 min", rating:5},...(c.history||[])].slice(0,50)
    }:c));
    setShowAdd(false);
    setNewS({ clientId:"", type:"", tariffa:50, fineMese:false });
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"18px" }}>
        <div>
          <div style={{ fontSize:isMobile?"22px":"28px", fontWeight:"800" }}>Cassa</div>
          <div style={{ fontSize:"13px", color:colors.muted, marginTop:"2px" }}>
            {new Date().toLocaleDateString("it-IT",{month:"long",year:"numeric"})}
          </div>
        </div>
        <div style={{ display:"flex", gap:"8px" }}>
          <div style={{ display:"flex", background:colors.card, borderRadius:"10px", padding:"3px", border:`1px solid ${colors.border}` }}>
            {[{v:"mensile",l:"Mese"},{v:"riepilogo",l:"Riepilogo"}].map(t=>(
              <button key={t.v} onClick={()=>setVistaTab(t.v)} style={{ padding:"6px 10px", borderRadius:"8px", border:"none", cursor:"pointer", fontSize:"11px", fontWeight:"700", background:vistaTab===t.v?colors.accent:"transparent", color:vistaTab===t.v?colors.bg:colors.muted }}>
                {t.l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Totali */}
      {/* Totali — solo nella vista Mese */}
      {vistaTab==="mensile" && (
        <>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", marginBottom:"10px" }}>
            <div style={{ ...card, borderTop:`3px solid ${colors.success}` }}>
              <div style={{ fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>Incassato</div>
              <div style={{ fontSize:"28px", fontWeight:"800", color:colors.success, marginTop:"4px" }}>€{totaleIncassato}</div>
              <div style={{ fontSize:"11px", color:colors.muted, marginTop:"2px" }}>{sessMese.filter(s=>s.pagato).length} sessioni</div>
            </div>
            <div style={{ ...card, borderTop:`3px solid ${colors.orange}` }}>
              <div style={{ fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>Da incassare</div>
              <div style={{ fontSize:"28px", fontWeight:"800", color:colors.orange, marginTop:"4px" }}>€{totaleDaIncassare}</div>
              <div style={{ fontSize:"11px", color:colors.muted, marginTop:"2px" }}>{sessMese.filter(s=>!s.pagato).length} sessioni</div>
            </div>
          </div>
          <div style={{ ...card, marginBottom:"16px", borderTop:`3px solid ${colors.accent}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
              <div>
                <div style={{ fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>Totale maggio</div>
                <div style={{ fontSize:"11px", color:colors.muted, marginTop:"2px" }}>{sessMese.length} sessioni totali</div>
              </div>
              <div style={{ fontSize:"32px", fontWeight:"800", color:colors.accent }}>€{totaleIncassato + totaleDaIncassare}</div>
            </div>
            {/* Barra progressione incasso */}
            {(totaleIncassato + totaleDaIncassare) > 0 && (
              <div>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:"10px", color:colors.muted, marginBottom:"4px" }}>
                  <span>Incassato {Math.round(totaleIncassato/(totaleIncassato+totaleDaIncassare)*100)}%</span>
                  <span>€{totaleIncassato} di €{totaleIncassato+totaleDaIncassare}</span>
                </div>
                <div style={{ background:colors.surface, borderRadius:"6px", height:"8px", overflow:"hidden" }}>
                  <div style={{ width:`${Math.round(totaleIncassato/(totaleIncassato+totaleDaIncassare)*100)}%`, height:"100%", background:colors.success, borderRadius:"6px", transition:"width 0.5s" }}/>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Modal aggiungi sessione */}
      {vistaTab==="riepilogo" && riepilogo.filter(c=>c.pending.length>0).length > 0 && (
        <div style={{ ...card, marginBottom:"16px" }}>
          {/* Header principale — apre/chiude tutti */}
          <div onClick={()=>togglePagati('saldi_aperti_main')} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", cursor:"pointer", marginBottom: expandedPagati['saldi_aperti_main']?"14px":"0" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
              <span style={{ width:"8px", height:"8px", borderRadius:"50%", background:colors.orange, display:"inline-block" }}/>
              <span style={{ fontSize:"15px", fontWeight:"700" }}>Saldi aperti</span>
              <span style={{ background:`${colors.orange}20`, color:colors.orange, borderRadius:"20px", padding:"2px 8px", fontSize:"11px", fontWeight:"700" }}>
                {riepilogo.filter(c=>c.pending.length>0).length} clienti · €{riepilogo.filter(c=>c.pending.length>0).reduce((s,c)=>s+c.totale,0)}
              </span>
            </div>
            <span style={{ fontSize:"16px", color:colors.orange }}>{expandedPagati['saldi_aperti_main']?"▲":"▼"}</span>
          </div>
          {expandedPagati['saldi_aperti_main'] && riepilogo.filter(c=>c.pending.length>0).map((c,i,arr) => (
            <div key={c.id} style={{ borderBottom:i<arr.length-1?`1px solid ${colors.border}`:"none" }}>
              {/* Header cliente — cliccabile */}
              <div onClick={()=>togglePagati('open_'+c.id)}
                style={{ display:"flex", alignItems:"center", gap:"12px", padding:"12px 0", cursor:"pointer" }}>
                <div style={avatarStyle(colors.accent,40)}>{c.avatar}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:"700", fontSize:"14px" }}>{c.name}</div>
                  <div style={{ fontSize:"11px", color:colors.muted, marginTop:"2px" }}>{c.pending.length} sessioni · {c.pagamentoFineMese?"Fine mese":"Paga subito"}</div>
                </div>
                <div style={{ textAlign:"right", display:"flex", alignItems:"center", gap:"8px" }}>
                  <div style={{ fontSize:"18px", fontWeight:"800", color:colors.orange }}>€{c.totale}</div>
                  <div style={{ fontSize:"14px", color:colors.muted }}>{expandedPagati['open_'+c.id] ? "▲" : "▼"}</div>
                </div>
              </div>
              {/* Dettaglio espandibile */}
              {expandedPagati['open_'+c.id] && (
                <div style={{ paddingLeft:"52px", paddingBottom:"12px" }}>
                  {c.pending.map((s,j)=>(
                    <div key={s.id} style={{ display:"flex", justifyContent:"space-between", fontSize:"11px", color:colors.muted, padding:"3px 0" }}>
                      <span>{s.date} · {s.type}</span>
                      <span style={{ color:colors.orange, fontWeight:"700" }}>€{s.tariffa}</span>
                    </div>
                  ))}
                  <button onClick={()=>saldaCliente(c.id)} style={{ ...btnStyle("primary", colors.success), padding:"7px 16px", fontSize:"12px", marginTop:"10px", color:colors.bg, width:"100%" }}>
                    Salda tutto ✓ — €{c.totale}
                  </button>
                </div>
              )}
              {/* Toggle sessioni pagate */}
              {c.pagati.length>0 && (
                <div style={{ marginTop:"8px", paddingLeft:"52px" }}>
                  <button onClick={()=>togglePagati(c.id)} style={{ background:"transparent", border:"none", color:colors.muted, fontSize:"11px", cursor:"pointer", padding:"0", fontWeight:"600" }}>
                    {expandedPagati[c.id] ? "▲ Nascondi pagate" : `▼ Vedi ${c.pagati.length} sessioni pagate`}
                  </button>
                  {expandedPagati[c.id] && (
                    <div style={{ marginTop:"6px" }}>
                      {c.pagati.sort((a,b)=>b.date?.localeCompare?.(a.date)||0).map((s,j)=>(
                        <div key={s.id} style={{ display:"flex", justifyContent:"space-between", fontSize:"11px", color:colors.muted, padding:"3px 0", borderTop:j>0?`1px solid ${colors.border}40`:"none" }}>
                          <span style={{ color:colors.success }}>✓ {s.date} · {s.type}</span>
                          <span style={{ color:colors.success, fontWeight:"700" }}>€{s.tariffa}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}


      {/* Incassato — clienti che hanno già pagato */}
      {vistaTab==="riepilogo" && sessMese.filter(s=>s.pagato).length > 0 && (
        <div style={{ ...card, marginBottom:"16px" }}>
          <div onClick={()=>togglePagati('incassato_main')} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", cursor:"pointer", marginBottom: expandedPagati['incassato_main']?"14px":"0" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
              <span style={{ width:"8px", height:"8px", borderRadius:"50%", background:colors.success, display:"inline-block" }}/>
              <span style={{ fontSize:"15px", fontWeight:"700" }}>Incassato</span>
              <span style={{ background:`${colors.success}20`, color:colors.success, borderRadius:"20px", padding:"2px 8px", fontSize:"11px", fontWeight:"700" }}>
                €{totaleIncassato}
              </span>
            </div>
            <span style={{ fontSize:"16px", color:colors.success }}>{expandedPagati['incassato_main']?"▲":"▼"}</span>
          </div>
          {expandedPagati['incassato_main'] && (() => {
            // Raggruppa sessioni pagate per cliente
            const perCliente = {};
            sessMese.filter(s=>s.pagato).forEach(s=>{
              const c = clients.find(x=>x.id===s.clientId);
              if(!c) return;
              if(!perCliente[c.id]) perCliente[c.id]={...c, sessioni:[], tot:0};
              perCliente[c.id].sessioni.push(s);
              perCliente[c.id].tot += s.tariffa;
            });
            return Object.values(perCliente).sort((a,b)=>b.tot-a.tot).map((c,i,arr)=>(
              <div key={c.id} style={{ borderBottom:i<arr.length-1?`1px solid ${colors.border}`:"none" }}>
                <div onClick={()=>togglePagati('inc_'+c.id)} style={{ display:"flex", alignItems:"center", gap:"12px", padding:"12px 0", cursor:"pointer" }}>
                  <div style={avatarStyle(colors.success,40)}>{c.avatar}</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:"700", fontSize:"14px" }}>{c.name}</div>
                    <div style={{ fontSize:"11px", color:colors.muted, marginTop:"2px" }}>{c.sessioni.length} sessioni · Pagato ✓</div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                    <div style={{ fontSize:"18px", fontWeight:"800", color:colors.success }}>€{c.tot}</div>
                    <div style={{ fontSize:"14px", color:colors.muted }}>{expandedPagati['inc_'+c.id]?"▲":"▼"}</div>
                  </div>
                </div>
                {expandedPagati['inc_'+c.id] && (
                  <div style={{ paddingLeft:"52px", paddingBottom:"12px" }}>
                    {c.sessioni.sort((a,b)=>b.date?.localeCompare?.(a.date)||0).map((s,j)=>(
                      <div key={s.id} style={{ display:"flex", justifyContent:"space-between", fontSize:"11px", color:colors.muted, padding:"3px 0" }}>
                        <span style={{ color:colors.success }}>✓ {s.date} · {s.type}</span>
                        <span style={{ color:colors.success, fontWeight:"700" }}>€{s.tariffa}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ));
          })()}
        </div>
      )}

      {/* Modal aggiungi sessione */}
      {showAdd && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.7)", zIndex:200, display:"flex", alignItems:"flex-end" }} onClick={()=>setShowAdd(false)}>
          <div style={{ background:colors.surface, borderRadius:"20px 20px 0 0", padding:"24px", width:"100%", maxWidth:"480px", margin:"0 auto" }} onClick={e=>e.stopPropagation()}>
            <div style={{ fontSize:"17px", fontWeight:"800", marginBottom:"20px" }}>Nuova Sessione</div>

            <div style={{ marginBottom:"14px" }}>
              <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"6px", fontWeight:"600" }}>Cliente</div>
              <select value={newS.clientId} onChange={e=>setNewS(p=>({...p,clientId:e.target.value}))}
                style={{ width:"100%", background:colors.card, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"12px", color:colors.text, fontSize:"14px", outline:"none" }}>
                <option value="">Seleziona...</option>
                {clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div style={{ marginBottom:"14px" }}>
              <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"6px", fontWeight:"600" }}>Tipo sessione</div>
              <input value={newS.type} onChange={e=>setNewS(p=>({...p,type:e.target.value}))} placeholder="Es. Ipertrofia, Cardio, HIIT..."
                style={{ width:"100%", background:colors.card, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"12px", color:colors.text, fontSize:"14px", outline:"none" }}/>
            </div>

            <div style={{ marginBottom:"14px" }}>
              <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"8px", fontWeight:"600" }}>Tariffa</div>
              <div style={{ display:"flex", gap:"8px" }}>
                {TARIFFE.map(t=>(
                  <button key={t} onClick={()=>setNewS(p=>({...p,tariffa:t}))}
                    style={{ flex:1, padding:"10px 0", borderRadius:"10px", border:`1px solid ${newS.tariffa===t?colors.accent:colors.border}`, background:newS.tariffa===t?`${colors.accent}15`:"transparent", color:newS.tariffa===t?colors.accent:colors.muted, fontWeight:"700", fontSize:"13px", cursor:"pointer" }}>
                    €{t}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom:"20px" }}>
              <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"8px", fontWeight:"600" }}>Pagamento</div>
              <div style={{ display:"flex", gap:"8px" }}>
                {[{v:false,l:"Paga subito"},{v:true,l:"Fine mese"}].map(opt=>(
                  <button key={String(opt.v)} onClick={()=>setNewS(p=>({...p,fineMese:opt.v}))}
                    style={{ flex:1, padding:"10px", borderRadius:"10px", border:`1px solid ${newS.fineMese===opt.v?colors.accent:colors.border}`, background:newS.fineMese===opt.v?`${colors.accent}15`:"transparent", color:newS.fineMese===opt.v?colors.accent:colors.muted, fontWeight:"700", fontSize:"13px", cursor:"pointer" }}>
                    {opt.l}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={()=>setShowAdd(false)} style={{ ...btnStyle("ghost"), flex:1 }}>Annulla</button>
              <button onClick={addSession} style={{ ...btnStyle("primary"), flex:2 }}>Aggiungi</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── CASSA CLIENTE (tab nel profilo) ─────────────────────────────────────────
function CassaCliente({ client, sessions, setSessions, onUpdateClient }) {
  const [editTariffa, setEditTariffa] = useState(false);
  const [tempTariffa, setTempTariffa] = useState(client.tariffa);
  const [tempFineMese, setTempFineMese] = useState(client.pagamentoFineMese);
  const mySessions = sessions.filter(s=>s.clientId===client.id);
  const pending = mySessions.filter(s=>!s.pagato);
  const paid = mySessions.filter(s=>s.pagato);
  const totPending = pending.reduce((a,s)=>a+s.tariffa,0);
  const totPaid = paid.reduce((a,s)=>a+s.tariffa,0);

  const saldaTutto = () => setSessions(p=>p.map(s=>s.clientId===client.id?{...s,pagato:true}:s));
  const saldaUna = (id) => setSessions(p=>p.map(s=>s.id===id?{...s,pagato:true}:s));

  return (
    <div>
      {/* Riepilogo */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", marginBottom:"14px" }}>
        <div style={{ ...card, borderTop:`3px solid ${colors.orange}`, padding:"14px" }}>
          <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>Da incassare</div>
          <div style={{ fontSize:"24px", fontWeight:"800", color:colors.orange, marginTop:"4px" }}>€{totPending}</div>
          <div style={{ fontSize:"11px", color:colors.muted }}>{pending.length} sessioni</div>
        </div>
        <div style={{ ...card, borderTop:`3px solid ${colors.success}`, padding:"14px" }}>
          <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>Incassato</div>
          <div style={{ fontSize:"24px", fontWeight:"800", color:colors.success, marginTop:"4px" }}>€{totPaid}</div>
          <div style={{ fontSize:"11px", color:colors.muted }}>{paid.length} sessioni</div>
        </div>
      </div>

      {/* Tariffa e modalità */}
      <div style={{ ...card, marginBottom:"14px" }}>
        {!editTariffa ? (
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <div style={{ fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>Tariffa</div>
              <div style={{ fontSize:"26px", fontWeight:"800", color:colors.accent, marginTop:"2px" }}>€{client.tariffa}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:"8px" }}>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>Modalità</div>
                <div style={{ fontSize:"14px", fontWeight:"700", marginTop:"2px", color:client.pagamentoFineMese?colors.orange:colors.success }}>
                  {client.pagamentoFineMese?"Fine mese":"Paga subito"}
                </div>
              </div>
              <button onClick={()=>setEditTariffa(true)} style={{ ...btnStyle("ghost"), padding:"5px 12px", fontSize:"11px" }}>✏️ Modifica</button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"14px" }}>Modifica impostazioni</div>
            <div style={{ marginBottom:"12px" }}>
              <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"8px", fontWeight:"600" }}>Tariffa</div>
              <div style={{ display:"flex", gap:"8px" }}>
                {TARIFFE.map(t=>(
                  <button key={t} onClick={()=>setTempTariffa(t)}
                    style={{ flex:1, padding:"10px 0", borderRadius:"10px", border:`1px solid ${tempTariffa===t?colors.accent:colors.border}`, background:tempTariffa===t?`${colors.accent}15`:"transparent", color:tempTariffa===t?colors.accent:colors.muted, fontWeight:"700", fontSize:"14px", cursor:"pointer" }}>
                    €{t}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom:"14px" }}>
              <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"8px", fontWeight:"600" }}>Modalità pagamento</div>
              <div style={{ display:"flex", gap:"8px" }}>
                {[{v:false,l:"Paga subito"},{v:true,l:"Fine mese"}].map(opt=>(
                  <button key={String(opt.v)} onClick={()=>setTempFineMese(opt.v)}
                    style={{ flex:1, padding:"10px", borderRadius:"10px", border:`1px solid ${tempFineMese===opt.v?colors.accent:colors.border}`, background:tempFineMese===opt.v?`${colors.accent}15`:"transparent", color:tempFineMese===opt.v?colors.accent:colors.muted, fontWeight:"700", fontSize:"13px", cursor:"pointer" }}>
                    {opt.l}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={()=>{ onUpdateClient({...client, tariffa:tempTariffa, pagamentoFineMese:tempFineMese}); setEditTariffa(false); }} style={{ ...btnStyle("primary"), width:"100%" }}>Fatto</button>
          </div>
        )}
      </div>

      {/* Saldi aperti */}
      {pending.length > 0 && (
        <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${colors.orange}` }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"12px" }}>
            <div style={{ fontSize:"14px", fontWeight:"700" }}>In sospeso</div>
            <button onClick={saldaTutto} style={{ ...btnStyle("primary", colors.success), padding:"6px 14px", color:colors.bg }}>Salda tutto ✓</button>
          </div>
          {pending.map((s,i)=>(
            <div key={s.id} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"8px 0", borderBottom:i<pending.length-1?`1px solid ${colors.border}`:"none" }}>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:"13px", fontWeight:"600", color:colors.muted }}>{s.date}</div>
              </div>
              <div style={{ fontSize:"14px", fontWeight:"800", color:colors.orange }}>€{s.tariffa}</div>
              <button onClick={()=>saldaUna(s.id)} style={{ ...btnStyle("ghost"), padding:"5px 10px", fontSize:"11px", color:colors.success, borderColor:colors.success+"60" }}>✓</button>
            </div>
          ))}
        </div>
      )}

      {/* Storico pagato */}
      {paid.length > 0 && (
        <div style={card}>
          <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"12px" }}>Storico pagamenti</div>
          {paid.map((s,i)=>(
            <div key={s.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:i<paid.length-1?`1px solid ${colors.border}`:"none" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                <span style={{ fontSize:"10px", color:colors.success, fontWeight:"700" }}>✓</span>
                <div style={{ fontSize:"13px", fontWeight:"600", color:colors.muted }}>{s.date}</div>
              </div>
              <div style={{ fontSize:"15px", fontWeight:"800" }}>€{s.tariffa}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── ESERCIZI PER ZONA ────────────────────────────────────────────────────────
const ESERCIZI_ZONE = [
  { zona:"Petto", color:"#FF6B6B", esercizi:["Panca Piana","Panca Inclinata","Panca Declinata","Croci Manubri","Croci ai Cavi","Push Up","Push Up con Disco","Dips alle Parallele","Chest Press Macchina","Peck Deck"] },
  { zona:"Dorso", color:"#4ECDC4", esercizi:["Lat Machine","Trazioni Corpo Libero","Rematore con Bilanciere","Rematore con Manubrio","Rematore ai Cavi","Pulley Basso","TRX Row","Chest Supported Row","Pullover ai Cavi","Face Pull"] },
  { zona:"Gambe", color:"#E8FF47", esercizi:["Squat","Squat Goblet","Leg Press","Stacco da Terra","Stacco Rumeno","Affondi","Split Squat","Bulgarian Split Squat","Leg Extension","Leg Curl","Calf Raise","Hip Thrust"] },
  { zona:"Spalle", color:"#A8E6CF", esercizi:["Military Press","Arnold Press","Lento Avanti Manubri","Alzate Laterali","Alzate Frontali","Alzate Posteriori","Face Pull","Upright Row","Scrollate"] },
  { zona:"Braccia", color:"#FF9F43", esercizi:["Curl con Bilanciere","Curl con Manubri","Curl al Cavo","Curl a Martello","Tricep Pushdown","French Press","Skull Crusher","Dips Strette","Kickback Triceps","Curl Concentrato"] },
  { zona:"Core",   color:"#C9B1FF", esercizi:["Plank","Crunch","Crunch Inverso","Russian Twist","Dead Bug","Pallof Press","Rollout con Ruota","Leg Raise","Side Plank","Mountain Climber","Ab Wheel"] },
  { zona:"Cardio & Funzionale", color:"#74B9FF", esercizi:["Burpees","Box Jump","Kettlebell Swing","Battle Rope","Jump Squat","TRX Squat","TRX Chest Press","Sled Push","Farmer Walk","Turkish Get Up"] },
];

// ─── ADD SERIE BUTTON ─────────────────────────────────────────────────────────
function AddSerieButton({ exDraft, setExDraft, color }) {
  const [open, setOpen] = useState(false);
  if (!open) return (
    <button onClick={()=>setOpen(true)} style={{ ...btnStyle("ghost"), fontSize:"12px", padding:"7px", marginTop:"4px", color, borderColor:color+"40", width:"100%" }}>
      + Aggiungi serie
    </button>
  );
  return (
    <div style={{ background:colors.surface, borderRadius:"10px", padding:"10px", marginTop:"4px" }}>
      <div style={{ fontSize:"11px", color:colors.muted, marginBottom:"8px", fontWeight:"600" }}>Tipo serie da aggiungere</div>
      <div style={{ display:"flex", gap:"6px" }}>
        {[
          { tipo:"forza",  label:"Forza" },
          { tipo:"volume", label:"Volume" },
          { tipo:"avvic",  label:"Avvic." },
        ].map(opt=>(
          <button key={opt.tipo} onClick={()=>{
            if (opt.tipo==="avvic") {
              // Aggiunge all'array warmup
              setExDraft(p=>({...p, warmup:[...(p.warmup||[]), {sets:"",kg:"",reps:"10",rest:"60s"}]}));
            } else {
              // Aggiunge all'array forza con il tipo
              const last = exDraft.forza?.[exDraft.forza.length-1]||{sets:"",kg:"",reps:"",rest:"120s"};
              setExDraft(p=>({...p, forza:[...(p.forza||[]), {...last, tipo:opt.tipo}]}));
            }
            setOpen(false);
          }} style={{ flex:1, padding:"8px 4px", borderRadius:"8px", border:`1px solid ${colors.border}`, background:"transparent", color:colors.muted, fontWeight:"700", fontSize:"12px", cursor:"pointer" }}>
            {opt.label}
          </button>
        ))}
        <button onClick={()=>setOpen(false)} style={{ padding:"8px", borderRadius:"8px", border:`1px solid ${colors.border}`, background:"transparent", color:colors.muted, fontSize:"14px", cursor:"pointer" }}>✕</button>
      </div>
    </div>
  );
}

// ─── SCROLL PICKER ────────────────────────────────────────────────────────────
function ScrollPicker({ value, onChange, values, width="60px", color=colors.accent, label="" }) {
  const [open, setOpen] = useState(false);
  const ref = React.useRef(null);
  const itemH = 40;
  const current = values.includes(String(value)) ? String(value) : values[0];

  React.useEffect(() => {
    if (open && ref.current) {
      const idx = values.indexOf(current);
      if (idx >= 0) ref.current.scrollTop = idx * itemH;
    }
  }, [open]);

  const handleScroll = () => {
    if (!ref.current) return;
    const idx = Math.round(ref.current.scrollTop / itemH);
    const clamped = Math.max(0, Math.min(idx, values.length - 1));
    onChange(values[clamped]);
  };

  return (
    <>
      {/* Campo valore — tap per aprire */}
      <div onClick={()=>setOpen(true)} style={{ width, height:"42px", borderRadius:"10px", background:colors.bg, border:`1px solid ${color}50`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0 }}>
        {label && <div style={{ fontSize:"8px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>{label}</div>}
        <div style={{ fontSize:"16px", fontWeight:"800", color }}>{current}</div>
      </div>

      {/* Modal rullo */}
      {open && (
        <div style={{ position:"fixed", inset:0, zIndex:300, display:"flex", flexDirection:"column", justifyContent:"flex-end" }} onClick={()=>setOpen(false)}>
          <div style={{ background:colors.surface, borderRadius:"20px 20px 0 0", padding:"16px", paddingBottom:"env(safe-area-inset-bottom,16px)" }} onClick={e=>e.stopPropagation()}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"12px" }}>
              <div style={{ fontSize:"13px", color:colors.muted, fontWeight:"600", textTransform:"uppercase", letterSpacing:"1px" }}>{label||"Seleziona"}</div>
              <button onClick={()=>setOpen(false)} style={{ background:colors.accent, border:"none", borderRadius:"8px", padding:"6px 16px", fontWeight:"800", fontSize:"13px", color:colors.bg, cursor:"pointer" }}>OK</button>
            </div>
            <div style={{ position:"relative", height:`${itemH*5}px`, overflow:"hidden" }}>
              <div style={{ position:"absolute", top:`${itemH*2}px`, left:0, right:0, height:`${itemH}px`, background:`${color}15`, borderTop:`1px solid ${color}40`, borderBottom:`1px solid ${color}40`, pointerEvents:"none", zIndex:1 }}/>
              <div ref={ref} onScroll={handleScroll} style={{ height:"100%", overflowY:"scroll", scrollSnapType:"y mandatory", WebkitOverflowScrolling:"touch", paddingTop:`${itemH*2}px`, paddingBottom:`${itemH*2}px`, scrollbarWidth:"none" }}>
                {values.map((v,i)=>(
                  <div key={i} onClick={()=>{ onChange(v); }} style={{ height:`${itemH}px`, display:"flex", alignItems:"center", justifyContent:"center", scrollSnapAlign:"start", fontSize:"20px", fontWeight:String(v)===current?"800":"400", color:String(v)===current?color:colors.muted, cursor:"pointer" }}>
                    {v}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const SERIE_VALS = Array.from({length:20},(_,i)=>String(i+1));
const KG_VALS   = ["5","7.5","10","12.5","15","17.5","20","22.5","25","27.5","30","32.5","35","37.5","40","42.5","45","47.5","50","52.5","55","57.5","60","62.5","65","67.5","70","72.5","75","77.5","80","82.5","85","87.5","90","92.5","95","100","105","110","115","120","125","130","140","150","160","170","180","200"];
const RIP_VALS  = Array.from({length:30},(_,i)=>String(i+1));
const REC_VALS  = ["15s","30s","45s","60s","75s","90s","120s","150s","180s","240s","300s"];

// ─── ADD ESERCIZIO INLINE ─────────────────────────────────────────────────────
function AddEsercizioInline({ program, programOverride, setProgramOverride }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("picker");
  const [newEx, setNewEx] = useState({ name:"", tipo:"forza", warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"}], forza:[{sets:"1",kg:"40",reps:"8",rest:"120s",tipo:"forza"}] });
  const [zonaAperta, setZonaAperta] = useState("Petto");
  const col = program.color;

  const sp = (val, onChange, type="kg", lbl="") => {
    const vals = type==="serie"?SERIE_VALS:type==="rip"?RIP_VALS:type==="rec"?REC_VALS:KG_VALS;
    return <ScrollPicker value={val||vals[0]} onChange={onChange} values={vals} color={col} label={lbl}/>;
  };

  const selectEx = (name) => { setNewEx(p=>({...p, name})); setStep("configura"); };

  const save = () => {
    if (!newEx.name) return;
    const base = programOverride || program;
    const ex = {
      name: newEx.name, sets: newEx.forza.length, reps: newEx.forza[0]?.reps||"", rest: newEx.forza[0]?.rest||"",
      note: "", forza: newEx.forza,
      warmup: newEx.tipo==="forza" ? newEx.warmup : undefined,
    };
    setProgramOverride({...base, workout:[...base.workout, ex]});
    setNewEx({ name:"", tipo:"forza", warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"}], forza:[{sets:"1",kg:"40",reps:"8",rest:"120s",tipo:"forza"}] });
    setOpen(false); setStep("picker");
  };

  return (
    <div style={{ marginTop:"14px" }}>
      {!open ? (
        <button onClick={()=>setOpen(true)} style={{ ...btnStyle("ghost"), width:"100%", borderStyle:"dashed", color:col, borderColor:col+"50" }}>
          + Aggiungi Esercizio
        </button>
      ) : step==="picker" ? (
        <div style={{ ...{ background:colors.card, borderRadius:"16px", padding:"16px", border:`1px solid ${colors.border}` } }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"14px" }}>
            <div style={{ fontSize:"14px", fontWeight:"800" }}>Scegli Esercizio</div>
            <button onClick={()=>setOpen(false)} style={{ background:"transparent", border:"none", color:colors.muted, fontSize:"20px", cursor:"pointer" }}>×</button>
          </div>

          {/* Scrivi manualmente */}
          <div style={{ marginBottom:"12px" }}>
            <input value={newEx.name} onChange={e=>setNewEx(p=>({...p,name:e.target.value}))} placeholder="Scrivi nome esercizio..."
              style={{ width:"100%", background:colors.surface, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"10px 14px", color:colors.text, fontSize:"14px", outline:"none" }}/>
            {newEx.name.length>2 && (
              <button onClick={()=>setStep("configura")} style={{ ...btnStyle("ghost"), width:"100%", marginTop:"6px", fontSize:"12px" }}>
                Usa "{newEx.name}" →
              </button>
            )}
          </div>

          {/* Scroll esercizi per zona */}
          <div style={{ maxHeight:"360px", overflowY:"auto" }}>
            {ESERCIZI_ZONE.map(z=>(
              <div key={z.zona} style={{ marginBottom:"8px" }}>
                <button onClick={()=>setZonaAperta(zonaAperta===z.zona?"":z.zona)}
                  style={{ width:"100%", display:"flex", justifyContent:"space-between", alignItems:"center", background:colors.surface, border:`1px solid ${zonaAperta===z.zona?z.color+"60":colors.border}`, borderRadius:"10px", padding:"10px 14px", cursor:"pointer", color:zonaAperta===z.zona?z.color:colors.text }}>
                  <span style={{ fontWeight:"700", fontSize:"13px" }}>{z.zona}</span>
                  <span style={{ fontSize:"12px" }}>{zonaAperta===z.zona?"▲":"▼"}</span>
                </button>
                {zonaAperta===z.zona && (
                  <div style={{ display:"flex", flexDirection:"column", gap:"4px", marginTop:"6px", paddingLeft:"8px" }}>
                    {z.esercizi.map(e=>(
                      <button key={e} onClick={()=>selectEx(e)}
                        style={{ textAlign:"left", background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"8px", padding:"9px 14px", cursor:"pointer", color:colors.text, fontSize:"13px", fontWeight:"600", display:"flex", alignItems:"center", gap:"8px" }}>
                        <span style={{ width:"8px", height:"8px", borderRadius:"50%", background:z.color, flexShrink:0 }}/>
                        {e}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      ) : (
        <div style={{ ...{ background:colors.card, borderRadius:"16px", padding:"16px", border:`1px solid ${colors.border}` }, borderTop:`3px solid ${col}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"14px" }}>
            <button onClick={()=>setStep("picker")} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"8px", color:colors.muted, padding:"4px 10px", fontSize:"14px", cursor:"pointer" }}>←</button>
            <div style={{ fontSize:"15px", fontWeight:"800" }}>{newEx.name}</div>
          </div>

          <div style={{ marginBottom:"14px" }}>
            <div style={{ fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px", fontWeight:"600" }}>Tipo serie</div>
            <div style={{ display:"flex", gap:"8px" }}>
              {[{v:"forza",l:"Forza"},{v:"volume",l:"Volume"},{v:"avvicinamento",l:"Avvic."}].map(opt=>(
                <button key={opt.v} onClick={()=>setNewEx(p=>({...p,tipo:opt.v}))}
                  style={{ flex:1, padding:"9px 4px", borderRadius:"10px", border:`1px solid ${newEx.tipo===opt.v?col:colors.border}`, background:newEx.tipo===opt.v?`${col}15`:"transparent", color:newEx.tipo===opt.v?col:colors.muted, fontWeight:"700", fontSize:"12px", cursor:"pointer" }}>
                  {opt.l}
                </button>
              ))}
            </div>
          </div>

          {newEx.tipo==="forza" && (
            <div style={{ marginBottom:"12px" }}>
              <div style={{ fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"10px", fontWeight:"700" }}>Avvicinamento · rec. 60s</div>
              {/* Controllo numero serie avvicinamento */}
              <div style={{ display:"flex", alignItems:"center", gap:"10px", background:colors.surface, borderRadius:"10px", padding:"10px 14px", marginBottom:"12px" }}>
                <span style={{ fontSize:"12px", color:colors.muted, fontWeight:"600", flex:1 }}>Numero serie</span>
                <button onClick={()=>setNewEx(p=>p.warmup.length>1?{...p,warmup:p.warmup.slice(0,-1)}:p)}
                  style={{ width:"32px", height:"32px", borderRadius:"8px", border:`1px solid ${colors.border}`, background:"transparent", color:colors.text, fontSize:"18px", cursor:"pointer", fontWeight:"700" }}>−</button>
                <span style={{ fontSize:"20px", fontWeight:"800", color:colors.accent, minWidth:"24px", textAlign:"center" }}>{newEx.warmup.length}</span>
                <button onClick={()=>setNewEx(p=>({...p,warmup:[...p.warmup,{sets:"",kg:"",reps:"10",rest:"60s"}]}))}
                  style={{ width:"32px", height:"32px", borderRadius:"8px", border:`1px solid ${colors.border}`, background:"transparent", color:colors.text, fontSize:"18px", cursor:"pointer", fontWeight:"700" }}>+</button>
              </div>
              {newEx.warmup.map((w,wi)=>(
                <div key={wi} style={{ display:"flex", alignItems:"center", gap:"6px", marginBottom:"6px" }}>
                  <span style={{ fontSize:"11px", color:colors.muted, width:"22px", fontWeight:"700" }}>S{wi+1}</span>
                  {sp(w.sets, v=>{ const n=[...newEx.warmup]; n[wi]={...n[wi],sets:v}; setNewEx(p=>({...p,warmup:n})); }, "serie", "serie")}
                  {sp(w.kg,   v=>{ const n=[...newEx.warmup]; n[wi]={...n[wi],kg:v};   setNewEx(p=>({...p,warmup:n})); }, "kg",    "kg")}
                  {sp(w.reps, v=>{ const n=[...newEx.warmup]; n[wi]={...n[wi],reps:v}; setNewEx(p=>({...p,warmup:n})); }, "rip",   "rip")}
                  {sp(w.rest||"60s", v=>{ const n=[...newEx.warmup]; n[wi]={...n[wi],rest:v}; setNewEx(p=>({...p,warmup:n})); }, "rec", "rec")}
                  <button onClick={()=>setNewEx(p=>({...p,warmup:p.warmup.filter((_,x)=>x!==wi)}))} style={{ background:"transparent", border:"none", color:colors.danger, fontSize:"18px", cursor:"pointer" }}>×</button>
                </div>
              ))}
              <button onClick={()=>setNewEx(p=>({...p,warmup:[...p.warmup,{sets:"",kg:"",reps:"10",rest:"60s"}]}))}
                style={{ ...btnStyle("ghost"), fontSize:"11px", padding:"5px 10px", marginTop:"4px" }}>+ Serie avvic.</button>
            </div>
          )}

          <div style={{ marginBottom:"14px" }}>
            <div style={{ fontSize:"11px", color:newEx.tipo==="volume"?colors.blue:col, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"10px", fontWeight:"700" }}>
              {newEx.tipo==="volume" ? "Serie volume" : "Serie forza"}
            </div>

            {/* Controllo numero serie */}
            <div style={{ display:"flex", alignItems:"center", gap:"10px", background:colors.surface, borderRadius:"10px", padding:"10px 14px", marginBottom:"12px" }}>
              <span style={{ fontSize:"12px", color:colors.muted, fontWeight:"600", flex:1 }}>Numero serie</span>
              <button onClick={()=>setNewEx(p=>({...p,forza:p.forza.slice(0,-1).length>0?p.forza.slice(0,-1):p.forza}))}
                style={{ width:"32px", height:"32px", borderRadius:"8px", border:`1px solid ${colors.border}`, background:"transparent", color:colors.text, fontSize:"18px", cursor:"pointer", fontWeight:"700" }}>−</button>
              <span style={{ fontSize:"20px", fontWeight:"800", color:col, minWidth:"24px", textAlign:"center" }}>{newEx.forza.length}</span>
              <button onClick={()=>setNewEx(p=>({...p,forza:[...p.forza,{...p.forza[p.forza.length-1]||{sets:"",kg:"",reps:"",rest:"120s"}}]}))}
                style={{ width:"32px", height:"32px", borderRadius:"8px", border:`1px solid ${colors.border}`, background:"transparent", color:colors.text, fontSize:"18px", cursor:"pointer", fontWeight:"700" }}>+</button>
            </div>

            {newEx.forza.map((f,fi)=>(
              <div key={fi} style={{ display:"flex", alignItems:"center", gap:"6px", marginBottom:"6px" }}>
                <span style={{ fontSize:"11px", color:newEx.tipo==="volume"?colors.blue:col, fontWeight:"800", width:"22px" }}>{newEx.tipo==="volume"?`V${fi+1}`:`F${fi+1}`}</span>
                {sp(f.sets, v=>{ const n=[...newEx.forza]; n[fi]={...n[fi],sets:v}; setNewEx(p=>({...p,forza:n})); }, "serie", "serie")}
                {sp(f.kg,   v=>{ const n=[...newEx.forza]; n[fi]={...n[fi],kg:v};   setNewEx(p=>({...p,forza:n})); }, "kg",    "kg")}
                {sp(f.reps, v=>{ const n=[...newEx.forza]; n[fi]={...n[fi],reps:v}; setNewEx(p=>({...p,forza:n})); }, "rip",   "rip")}
                {sp(f.rest, v=>{ const n=[...newEx.forza]; n[fi]={...n[fi],rest:v}; setNewEx(p=>({...p,forza:n})); }, "rec",   "rec")}
                <button onClick={()=>setNewEx(p=>({...p,forza:p.forza.filter((_,x)=>x!==fi)}))} style={{ background:"transparent", border:"none", color:colors.danger, fontSize:"18px", cursor:"pointer" }}>×</button>
              </div>
            ))}
          </div>

          <div style={{ display:"flex", gap:"8px" }}>
            <button onClick={()=>setOpen(false)} style={{ ...btnStyle("ghost"), flex:1 }}>Annulla</button>
            <button onClick={save} style={{ ...btnStyle("primary"), flex:2 }}>Aggiungi</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── TEMPLATE METODO PERFORMANCE ─────────────────────────────────────────────
const avvPanca  = [{sets:"1",kg:"40",reps:"10",rest:"60s"},{sets:"1",kg:"60",reps:"8",rest:"60s"},{sets:"1",kg:"70",reps:"5",rest:"60s"}];
const avvLat    = [{sets:"1",kg:"40",reps:"10",rest:"60s"},{sets:"1",kg:"60",reps:"8",rest:"60s"},{sets:"1",kg:"70",reps:"5",rest:"60s"}];
const avvStacco = [{sets:"1",kg:"30",reps:"10",rest:"60s"},{sets:"1",kg:"40",reps:"8",rest:"60s"},{sets:"1",kg:"50",reps:"5",rest:"60s"}];
const avvSqt    = [{sets:"1",kg:"40",reps:"10",rest:"60s"},{sets:"1",kg:"60",reps:"8",rest:"60s"},{sets:"1",kg:"80",reps:"5",rest:"60s"}];
const mkF = (kg,reps="5",n=5) => Array.from({length:n},()=>({sets:"1",kg,reps,rest:"120s",tipo:"forza"}));
const mkV = (kg,reps="12",n=4) => Array.from({length:n},()=>({sets:"1",kg,reps,rest:"90s",tipo:"volume"}));

const TEMPLATES = [
  { group:"Scheda A — Parte Alta", name:"Solo Petto · Forza", color:"#FF6B6B", workout:[
    {name:"SCHEDA A · PETTO · FORZA",sets:0,reps:"—",rest:"—",note:""},
    {name:"Panca Piana",sets:5,reps:"5",rest:"120s",note:"Fondamentale",warmup:avvPanca,forza:mkF("80","5",5)},
    {name:"Panca Inclinata",sets:4,reps:"6",rest:"120s",note:"",warmup:[{sets:"1",kg:"50",reps:"10",rest:"60s"}],forza:mkF("70","6",4)},
    {name:"VOLUME · PETTO",sets:0,reps:"—",rest:"—",note:""},
    {name:"Push Up con Disco",sets:4,reps:"15",rest:"90s",note:"Disco 10kg",forza:mkV("10","15",4)},
    {name:"Croci ai Cavi",sets:3,reps:"15",rest:"60s",note:"",forza:mkV("20","15",3)},
  ]},
  { group:"Scheda A — Parte Alta", name:"Solo Dorso · Forza", color:"#4ECDC4", workout:[
    {name:"SCHEDA A · DORSO · FORZA",sets:0,reps:"—",rest:"—",note:""},
    {name:"Lat Machine",sets:5,reps:"5",rest:"120s",note:"Fondamentale",warmup:avvLat,forza:mkF("80","5",5)},
    {name:"Rematore con Bilanciere",sets:5,reps:"8",rest:"120s",note:"",warmup:[{sets:"1",kg:"30",reps:"10",rest:"60s"},{sets:"1",kg:"40",reps:"8",rest:"60s"}],forza:mkF("60","8",5)},
    {name:"VOLUME · DORSO",sets:0,reps:"—",rest:"—",note:""},
    {name:"Trazioni Corpo Libero",sets:4,reps:"10",rest:"90s",note:"",forza:mkV("corpo lib.","10",4)},
    {name:"TRX Row",sets:3,reps:"12",rest:"60s",note:"",forza:mkV("—","12",3)},
  ]},
  { group:"Scheda A — Parte Alta", name:"Petto + Dorso · Forza", color:"#E8FF47", workout:[
    {name:"SCHEDA A · PETTO E DORSO · FORZA",sets:0,reps:"—",rest:"—",note:"Superserie agonista/antagonista"},
    {name:"Panca Piana",sets:5,reps:"5",rest:"120s",note:"Superserie con Lat Machine",warmup:avvPanca,forza:mkF("80","5",5)},
    {name:"Lat Machine",sets:5,reps:"5",rest:"120s",note:"Superserie con Panca Piana",warmup:avvLat,forza:mkF("80","5",5)},
    {name:"Stacco da Terra",sets:5,reps:"10",rest:"120s",note:"Superserie con Rematore",warmup:avvStacco,forza:mkF("60","10",5)},
    {name:"Rematore con Bilanciere",sets:5,reps:"10",rest:"120s",note:"Superserie con Stacco",warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"},{sets:"1",kg:"30",reps:"8",rest:"60s"}],forza:mkF("40","10",5)},
  ]},
  { group:"Scheda A — Parte Alta", name:"Petto + Dorso · Volume", color:"#4A90E2", workout:[
    {name:"SCHEDA A · PETTO E DORSO · VOLUME",sets:0,reps:"—",rest:"—",note:"Superserie agonista/antagonista"},
    {name:"Push Up con Disco",sets:4,reps:"15",rest:"90s",note:"Superserie con Trazioni",forza:mkV("10","15",4)},
    {name:"Trazioni Corpo Libero",sets:4,reps:"10",rest:"90s",note:"Superserie con Push Up",forza:mkV("corpo lib.","10",4)},
    {name:"Spinte Manubri",sets:4,reps:"12",rest:"90s",note:"",forza:mkV("30","12",4)},
    {name:"TRX Row",sets:3,reps:"12",rest:"60s",note:"",forza:mkV("—","12",3)},
  ]},
  { group:"Scheda A — Parte Alta", name:"Petto + Dorso · Forza + Volume", color:"#E8FF47", workout:[
    {name:"SCHEDA A · PETTO E DORSO · FORZA",sets:0,reps:"—",rest:"—",note:"Superserie agonista/antagonista"},
    {name:"Panca Piana",sets:5,reps:"5",rest:"120s",note:"Superserie con Lat Machine",warmup:avvPanca,forza:mkF("80","5",5)},
    {name:"Lat Machine",sets:5,reps:"5",rest:"120s",note:"Superserie con Panca Piana",warmup:avvLat,forza:mkF("80","5",5)},
    {name:"SCHEDA A · PETTO E DORSO · VOLUME",sets:0,reps:"—",rest:"—",note:""},
    {name:"Push Up con Disco",sets:4,reps:"15",rest:"90s",note:"Superserie con Trazioni",forza:mkV("10","15",4)},
    {name:"Trazioni Corpo Libero",sets:4,reps:"10",rest:"90s",note:"",forza:mkV("corpo lib.","10",4)},
    {name:"TRX Row",sets:3,reps:"12",rest:"60s",note:"",forza:mkV("—","12",3)},
  ]},
  { group:"Scheda B — Parte Bassa", name:"Solo Gambe · Forza", color:"#A8E6CF", workout:[
    {name:"SCHEDA B · GAMBE · FORZA",sets:0,reps:"—",rest:"—",note:"Superserie agonista/antagonista"},
    {name:"Squat",sets:5,reps:"5",rest:"120s",note:"Fondamentale",warmup:avvSqt,forza:mkF("100","5",5)},
    {name:"Stacco da Terra",sets:5,reps:"5",rest:"120s",note:"Superserie con Squat",warmup:avvStacco,forza:mkF("80","5",5)},
    {name:"VOLUME · GAMBE",sets:0,reps:"—",rest:"—",note:""},
    {name:"Leg Press",sets:4,reps:"15",rest:"90s",note:"",forza:mkV("120","15",4)},
    {name:"Leg Curl",sets:3,reps:"12",rest:"60s",note:"",forza:mkV("40","12",3)},
  ]},
  { group:"Scheda B — Parte Bassa", name:"Solo Braccia · Forza + Volume", color:"#FF9F43", workout:[
    {name:"SCHEDA B · BRACCIA · FORZA",sets:0,reps:"—",rest:"—",note:"Superserie bicipiti/tricipiti"},
    {name:"Curl con Bilanciere",sets:5,reps:"8",rest:"120s",note:"Superserie con Tricep",warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"},{sets:"1",kg:"30",reps:"8",rest:"60s"}],forza:mkF("40","8",5)},
    {name:"Tricep Pushdown",sets:5,reps:"8",rest:"120s",note:"Superserie con Curl",warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"}],forza:mkF("35","8",5)},
    {name:"VOLUME · BRACCIA",sets:0,reps:"—",rest:"—",note:""},
    {name:"Curl a Martello",sets:4,reps:"12",rest:"60s",note:"",forza:mkV("20","12",4)},
    {name:"French Press",sets:4,reps:"12",rest:"60s",note:"",forza:mkV("30","12",4)},
  ]},
  { group:"Scheda B — Parte Bassa", name:"Gambe + Braccia · Forza", color:"#C9B1FF", workout:[
    {name:"SCHEDA B · GAMBE · FORZA",sets:0,reps:"—",rest:"—",note:""},
    {name:"Squat",sets:5,reps:"5",rest:"120s",note:"Fondamentale",warmup:avvSqt,forza:mkF("100","5",5)},
    {name:"Stacco da Terra",sets:5,reps:"5",rest:"120s",note:"",warmup:avvStacco,forza:mkF("80","5",5)},
    {name:"SCHEDA B · BRACCIA · FORZA",sets:0,reps:"—",rest:"—",note:"Superserie bicipiti/tricipiti"},
    {name:"Curl con Bilanciere",sets:4,reps:"8",rest:"120s",note:"Superserie con Tricep",warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"}],forza:mkF("40","8",4)},
    {name:"Tricep Pushdown",sets:4,reps:"8",rest:"120s",note:"Superserie con Curl",warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"}],forza:mkF("35","8",4)},
  ]},
  { group:"Scheda B — Parte Bassa", name:"Gambe + Braccia · Forza + Volume", color:"#C9B1FF", workout:[
    {name:"SCHEDA B · GAMBE · FORZA",sets:0,reps:"—",rest:"—",note:""},
    {name:"Squat",sets:5,reps:"5",rest:"120s",note:"Fondamentale",warmup:avvSqt,forza:mkF("100","5",5)},
    {name:"Stacco da Terra",sets:5,reps:"5",rest:"120s",note:"",warmup:avvStacco,forza:mkF("80","5",5)},
    {name:"SCHEDA B · BRACCIA · FORZA + VOLUME",sets:0,reps:"—",rest:"—",note:""},
    {name:"Curl con Bilanciere",sets:4,reps:"8",rest:"120s",note:"",warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"}],forza:mkF("40","8",4)},
    {name:"Tricep Pushdown",sets:4,reps:"8",rest:"120s",note:"",warmup:[{sets:"1",kg:"20",reps:"10",rest:"60s"}],forza:mkF("35","8",4)},
    {name:"VOLUME · GAMBE + BRACCIA",sets:0,reps:"—",rest:"—",note:""},
    {name:"Leg Press",sets:3,reps:"15",rest:"90s",note:"",forza:mkV("100","15",3)},
    {name:"Curl a Martello",sets:3,reps:"12",rest:"60s",note:"",forza:mkV("20","12",3)},
  ]},
  { group:"Full Body", name:"Full Body · Forza", color:"#E8FF47", workout:[
    {name:"FULL BODY · FORZA",sets:0,reps:"—",rest:"—",note:"Superserie agonista/antagonista"},
    {name:"Panca Piana",sets:5,reps:"5",rest:"120s",note:"Superserie con Lat Machine",warmup:avvPanca,forza:mkF("80","5",5)},
    {name:"Lat Machine",sets:5,reps:"5",rest:"120s",note:"Superserie con Panca Piana",warmup:avvLat,forza:mkF("80","5",5)},
    {name:"Squat",sets:5,reps:"5",rest:"120s",note:"Fondamentale",warmup:avvSqt,forza:mkF("100","5",5)},
    {name:"Stacco da Terra",sets:5,reps:"5",rest:"120s",note:"",warmup:avvStacco,forza:mkF("80","5",5)},
  ]},
  { group:"Full Body", name:"Full Body · Forza + Volume", color:"#E8FF47", workout:[
    {name:"FULL BODY · FORZA",sets:0,reps:"—",rest:"—",note:"Superserie agonista/antagonista"},
    {name:"Panca Piana",sets:5,reps:"5",rest:"120s",note:"Superserie con Lat Machine",warmup:avvPanca,forza:mkF("80","5",5)},
    {name:"Lat Machine",sets:5,reps:"5",rest:"120s",note:"Superserie con Panca Piana",warmup:avvLat,forza:mkF("80","5",5)},
    {name:"Squat",sets:5,reps:"5",rest:"120s",note:"Fondamentale",warmup:avvSqt,forza:mkF("100","5",5)},
    {name:"Stacco da Terra",sets:5,reps:"5",rest:"120s",note:"",warmup:avvStacco,forza:mkF("80","5",5)},
    {name:"FULL BODY · VOLUME",sets:0,reps:"—",rest:"—",note:""},
    {name:"Push Up con Disco",sets:4,reps:"15",rest:"90s",note:"Superserie con Trazioni",forza:mkV("10","15",4)},
    {name:"Trazioni Corpo Libero",sets:4,reps:"10",rest:"90s",note:"",forza:mkV("corpo lib.","10",4)},
    {name:"Leg Press",sets:3,reps:"15",rest:"90s",note:"",forza:mkV("100","15",3)},
  ]},
];

// ─── TEMPLATE SELECTOR ────────────────────────────────────────────────────────
function TemplateSelector({ onSelect }) {
  const [open, setOpen] = useState(false);
  const [gruppo, setGruppo] = useState(null);
  const gruppi = [...new Set(TEMPLATES.map(t=>t.group))];

  if (!open) return (
    <button onClick={()=>setOpen(true)} style={{ ...btnStyle("primary"), width:"100%", marginBottom:"14px" }}>
      📋 Scegli Template Metodo Performance
    </button>
  );

  return (
    <div style={{ ...card, marginBottom:"14px", borderTop:`3px solid ${colors.accent}` }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px" }}>
        <div style={{ fontSize:"15px", fontWeight:"800" }}>Template Metodo Performance</div>
        <button onClick={()=>setOpen(false)} style={{ background:"transparent", border:"none", color:colors.muted, fontSize:"20px", cursor:"pointer" }}>×</button>
      </div>
      {gruppi.map(g => (
        <div key={g} style={{ marginBottom:"8px" }}>
          <button onClick={()=>setGruppo(gruppo===g?null:g)} style={{ width:"100%", display:"flex", justifyContent:"space-between", alignItems:"center", background:colors.surface, border:`1px solid ${gruppo===g?colors.accent+"60":colors.border}`, borderRadius:"10px", padding:"12px 14px", cursor:"pointer", color:gruppo===g?colors.accent:colors.text }}>
            <span style={{ fontWeight:"700", fontSize:"14px" }}>{g}</span>
            <span>{gruppo===g?"▲":"▼"}</span>
          </button>
          {gruppo===g && (
            <div style={{ display:"flex", flexDirection:"column", gap:"6px", marginTop:"6px", paddingLeft:"8px" }}>
              {TEMPLATES.filter(t=>t.group===g).map((t,i) => (
                <button key={i} onClick={()=>{ onSelect(t); setOpen(false); setGruppo(null); }}
                  style={{ textAlign:"left", background:"transparent", border:`1px solid ${colors.border}`, borderLeft:`3px solid ${t.color}`, borderRadius:"8px", padding:"10px 14px", cursor:"pointer", color:colors.text, fontSize:"13px", fontWeight:"600" }}>
                  {t.name}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── SPEECH ───────────────────────────────────────────────────────────────────
const speak = (text) => {
  try {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "it-IT";
    utt.rate = 0.88;
    utt.pitch = 1.05;
    utt.volume = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const itVoice = voices.find(v=>v.name.includes("Federica")) ||
                    voices.find(v=>v.name.includes("Alice")) ||
                    voices.find(v=>v.lang.startsWith("it"));
    if (itVoice) utt.voice = itVoice;
    window.speechSynthesis.speak(utt);
  } catch(e) {}
};

const beep = () => {
  try {
    const ctx = new (window.AudioContext||window.webkitAudioContext)();
    [0, 0.15, 0.3].forEach(delay => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.3, ctx.currentTime+delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+delay+0.12);
      osc.start(ctx.currentTime+delay);
      osc.stop(ctx.currentTime+delay+0.15);
    });
  } catch(e) {}
  try { navigator.vibrate?.([200,100,200,100,400]); } catch(e) {}
};
// ─── BEAT RECUPERO ────────────────────────────────────────────────────────────
const playBeat = (() => {
  let ctx = null;
  let intervalId = null;
  let beatCount = 0;

  const stop = () => {
    if (intervalId) { clearInterval(intervalId); intervalId = null; }
    beatCount = 0;
  };

  const start = (totalSecs) => {
    stop();
    try {
      ctx = new (window.AudioContext||window.webkitAudioContext)();

      const kick = (time) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(150, time);
        osc.frequency.exponentialRampToValueAtTime(40, time+0.15);
        gain.gain.setValueAtTime(0.4, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time+0.2);
        osc.start(time); osc.stop(time+0.2);
      };

      const hihat = (time, vol=0.08) => {
        const buf = ctx.createBuffer(1, ctx.sampleRate*0.05, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for(let i=0;i<data.length;i++) data[i]=(Math.random()*2-1)*vol;
        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        src.buffer = buf;
        src.connect(gain); gain.connect(ctx.destination);
        gain.gain.setValueAtTime(vol, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time+0.05);
        src.start(time); src.stop(time+0.05);
      };

      const bass = (time, freq=80) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0.15, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time+0.3);
        osc.start(time); osc.stop(time+0.3);
      };

      // Pattern 4/4 — kick su 1 e 3, hihat ogni ottavo, bass su 2 e 4
      const bpm = 128;
      const step = 60/bpm;

      intervalId = setInterval(()=>{
        const t = ctx.currentTime;
        const beat = beatCount % 4;
        if (beat===0||beat===2) kick(t);        // kick su 1 e 3
        if (beat===1||beat===3) bass(t, 90);    // bass su 2 e 4
        hihat(t);                               // hihat su ogni beat
        hihat(t+step/2, 0.04);                 // hihat leggero a metà
        beatCount++;
      }, step*1000);

    } catch(e) {}
  };

  return { start, stop };
})();

function RecoveryTimer({ seconds, onDone }) {
  const secs = parseInt(String(seconds).replace(/[^0-9]/g,""))||60;
  const [left, setLeft] = useState(secs);
  const [running, setRunning] = useState(true);
  const [done, setDone] = useState(false);
  const [musicOn, setMusicOn] = useState(true);

  useEffect(()=>{
    if (musicOn && running && left>0) playBeat.start(secs);
    else playBeat.stop();
    return ()=>playBeat.stop();
  },[musicOn, running]);

  useEffect(()=>{
    if (!running || left<=0) return;
    const t = setTimeout(()=>setLeft(l=>l-1), 1000);
    return ()=>clearTimeout(t);
  },[running, left]);

  useEffect(()=>{
    if (left<=0 && !done) {
      setDone(true);
      playBeat.stop();
      beep();
      setTimeout(()=>speak("Recupero finito. Prossima serie!"), 400);
    } else if (left>0 && left<=10 && running) {
      speak(String(left));
    }
  },[left]);

  const pct = (left/secs)*100;
  const color = left>30?colors.success:left>10?colors.orange:colors.danger;
  const mm = String(Math.floor(left/60)).padStart(2,"0");
  const ss = String(left%60).padStart(2,"0");

  return (
    <div style={{ background:colors.card, borderRadius:"12px", padding:"14px", marginTop:"10px", display:"flex", alignItems:"center", gap:"12px" }}>
      <div style={{ width:"52px", height:"52px", position:"relative", flexShrink:0 }}>
        <svg width="52" height="52" style={{ transform:"rotate(-90deg)" }}>
          <circle cx="26" cy="26" r="22" fill="none" stroke={colors.border} strokeWidth="4"/>
          <circle cx="26" cy="26" r="22" fill="none" stroke={color} strokeWidth="4"
            strokeDasharray={2*Math.PI*22} strokeDashoffset={2*Math.PI*22*(1-pct/100)} strokeLinecap="round"/>
        </svg>
        <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"12px", fontWeight:"800", color }}>{mm}:{ss}</div>
      </div>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:"13px", fontWeight:"700", color }}>
          {left>0 ? "Recupero in corso..." : "⚡ Pronto per la prossima serie!"}
        </div>
        <div style={{ fontSize:"11px", color:colors.muted, marginTop:"2px" }}>
          {left>0 ? `${left}s rimanenti` : "Tocca per continuare"}
        </div>
      </div>
      <div style={{ display:"flex", gap:"6px" }}>
        <button onClick={()=>{ setMusicOn(m=>!m); }} style={{ background:musicOn?`${colors.accent}20`:colors.surface, border:`1px solid ${musicOn?colors.accent:colors.border}`, borderRadius:"8px", padding:"6px 10px", color:musicOn?colors.accent:colors.muted, fontSize:"14px", cursor:"pointer" }}>
          {musicOn?"🎵":"🔇"}
        </button>
        <button onClick={()=>{ playBeat.stop(); setRunning(r=>!r); }} style={{ background:colors.surface, border:`1px solid ${colors.border}`, borderRadius:"8px", padding:"6px 10px", color:colors.text, fontSize:"12px", cursor:"pointer", fontWeight:"700" }}>
          {running?"⏸":"▶"}
        </button>
        <button onClick={()=>{ playBeat.stop(); setLeft(0); onDone?.(); }} style={{ background:colors.accent, border:"none", borderRadius:"8px", padding:"6px 10px", color:colors.bg, fontSize:"12px", cursor:"pointer", fontWeight:"800" }}>
          Skip
        </button>
      </div>
    </div>
  );
}

// ─── AVVIA SESSIONE ───────────────────────────────────────────────────────────
function AvviaSessione({ client, program, sessions, setSessions, setClients, onUpdateClient }) {
  const [fase, setFase] = useState("idle");
  const [nota, setNota] = useState(program?.name||"");
  const [notaPT, setNotaPT] = useState(""); // nota privata del PT
  const [rating, setRating] = useState(5);
  const [tariffa, setTariffa] = useState(client.tariffa);
  const [pagato, setPagato] = useState(!client.pagamentoFineMese);
  const [serieCheck, setSerieCheck] = useState({});
  const [timerKey, setTimerKey] = useState(null);
  const [exNote, setExNote] = useState({});

  const today = new Date();
  const months = ["Gen","Feb","Mar","Apr","Mag","Giu","Lug","Ago","Set","Ott","Nov","Dic"];
  const dateLabel = `${today.getDate()} ${months[today.getMonth()]}`;
  const exercises = program?.workout?.filter(e=>e.sets>0)||[];

  const totaleCheck = Object.values(serieCheck).filter(Boolean).length;
  const totaleSerieAll = exercises.reduce((a,ex)=>{
    return a + (ex.warmup?.length||0) + (ex.forza?.length||0);
  },0);

  // Progressione suggerita — esercizi con tutte le serie completate
  const progressSuggestions = exercises.filter(ex=>ex.forza?.length>0).map((ex,exIdx)=>{
    const totSerie = ex.forza?.length||0;
    const completate = ex.forza?.filter((_,fi)=>serieCheck[`f_${exIdx}_${fi}`]).length||0;
    if (completate===totSerie && totSerie>0) {
      const kgArr = ex.forza.map(f=>parseFloat(String(f.kg).replace(/[^0-9.]/g,""))||0).filter(k=>k>0);
      const maxKg = Math.max(...kgArr);
      if (maxKg>0) return { name:ex.name, maxKg, suggerito: maxKg+2.5 };
    }
    return null;
  }).filter(Boolean);

  const salva = () => {
    const noteEsercizi = Object.entries(exNote).filter(([,v])=>v).map(([k,v])=>({ex:exercises[parseInt(k)]?.name||"", nota:v}));

    // 1. Salva sessione in cassa
    setSessions(prev=>[...prev,{
      id: Date.now(), clientId: client.id,
      date: today.toISOString().slice(0,10),
      type: nota||"Sessione", tariffa,
      pagato, fineMese: !pagato,
      note: noteEsercizi.map(n=>`${n.ex}: ${n.nota}`).join(" · ")
    }]);

    // 2. Aggiorna cliente: storico, note PT, tracciamento carichi
    const nuovoStorico = {
      date: dateLabel,
      type: nota||"Sessione",
      duration: "60 min",
      rating,
      notaPT: notaPT||"",
      carichi: exercises.filter(ex=>ex.forza?.length>0).map(ex=>({
        nome: ex.name,
        kg: Math.max(...(ex.forza||[]).map(f=>parseFloat(String(f.kg).replace(/[^0-9.]/g,""))||0))
      })).filter(e=>e.kg>0)
    };

    // 3. Aggiorna performance tests se progressione completa
    const nuoviTests = { ...(client.performanceTests||{}) };
    const ELITE_MAP = { "Panca Piana":"panca", "Lat Machine":"lat", "Stacco da Terra":"stacco", "Squat":"squat", "Rematore con Bilanciere":"rematore", "Military Press":"military" };
    progressSuggestions.forEach(s=>{
      const testId = Object.entries(ELITE_MAP).find(([nome])=>s.name.includes(nome))?.[1];
      if (testId) {
        const stdKg = (() => { const pesoKg=parseFloat(String(client.weight||"0").replace(/[^0-9.]/g,""))||0; const m={panca:1.0,lat:0.9,stacco:1.3,squat:1.1,rematore:0.7,military:0.6}[testId]||1; return pesoKg>0?Math.round(pesoKg*m/2.5)*2.5:null; })();
        const prevKg = parseFloat(nuoviTests[testId]?.valore||0);
        if (s.maxKg > prevKg) {
          nuoviTests[testId] = { valore: String(s.maxKg), data: dateLabel, auto:true };
        }
      }
    });

    setClients(prev=>prev.map(c=>c.id===client.id?{
      ...c,
      sessions: (c.sessions||0)+1,
      performanceTests: nuoviTests,
      history: [nuovoStorico, ...(c.history||[])].slice(0,50)
    }:c));

    // Reset
    setFase("idle"); setSerieCheck({}); setTimerKey(null);
    setExNote({}); setNota(program?.name||""); setRating(5);
    setTariffa(client.tariffa); setPagato(!client.pagamentoFineMese);
    setNotaPT("");
  };

  if (fase==="idle") return (
    <button onClick={()=>{
      setFase("workout");
      // Saluto personalizzato
      const ora = new Date().getHours();
      const giorno = new Date().getDay();
      const nome = client.name.split(" ")[0];
      const eta = client.age || 0;
      const saluto = ora<12 ? "Buongiorno" : ora<17 ? "Buon pomeriggio" : "Buonasera";

      const msg = `${saluto} ${nome}! Pronto a dare il meglio? Via, si parte!`;
      setTimeout(()=>speak(msg), 300);
    }} style={{ ...btnStyle("primary"), width:"100%", marginBottom:"14px", padding:"14px", fontSize:"15px" }}>
      ▶ Avvia Sessione
    </button>
  );

  if (fase==="workout") return (
    <div style={{ position:"fixed", inset:0, background:colors.bg, zIndex:200, overflowY:"auto" }}>
      <style>{`::-webkit-scrollbar{display:none}`}</style>

      {/* Header */}
      <div style={{ position:"sticky", top:0, background:colors.surface, borderBottom:`1px solid ${colors.border}`, padding:"14px 16px", display:"flex", alignItems:"center", gap:"12px", zIndex:10 }}>
        <button onClick={()=>{ if(window.confirm("Abbandonare la sessione?")){ setFase("idle"); setSerieCheck({}); setTimerKey(null); }}} style={{ background:colors.card, border:`1px solid ${colors.border}`, borderRadius:"8px", color:colors.text, padding:"6px 12px", cursor:"pointer", fontSize:"14px" }}>✕</button>
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:"800", fontSize:"15px" }}>{client.name}</div>
          <div style={{ fontSize:"11px", color:colors.muted }}>{program?.name} · {dateLabel}</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:"10px", color:colors.muted }}>Serie</div>
          <div style={{ fontSize:"16px", fontWeight:"800", color:colors.accent }}>{totaleCheck}/{totaleSerieAll}</div>
        </div>
        <button onClick={()=>setFase("fine")} style={{ ...btnStyle("primary"), padding:"8px 14px", fontSize:"12px" }}>Fine ✓</button>
      </div>

      {/* Barra progresso */}
      <div style={{ height:"3px", background:colors.border }}>
        <div style={{ height:"100%", width:`${totaleSerieAll>0?(totaleCheck/totaleSerieAll)*100:0}%`, background:colors.accent, transition:"width 0.3s" }}/>
      </div>

      <div style={{ padding:"16px" }}>
        {(()=>{
          const rendered = [];
          let i = 0;
          while (i < exercises.length) {
            const ex = exercises[i];
            const exIdx = i;

            // Separatore blocco
            if (ex.sets === 0) {
              rendered.push(
                <div key={`sep_${i}`} style={{ display:"flex", alignItems:"center", gap:"10px", margin:"18px 0 10px" }}>
                  <div style={{ flex:1, height:"1px", background:colors.border }}/>
                  <div style={{ fontSize:"10px", fontWeight:"800", color:program.color, textTransform:"uppercase", letterSpacing:"1.5px", whiteSpace:"nowrap" }}>{ex.name}</div>
                  <div style={{ flex:1, height:"1px", background:colors.border }}/>
                </div>
              );
              i++; continue;
            }

            // Raggruppa superserie
            if (ex.superserie) {
              const ssKey = ex.superserie;
              const gruppo = [];
              let j = i;
              while (j < exercises.length && exercises[j].superserie === ssKey) {
                gruppo.push({ ex: exercises[j], exIdx: j });
                j++;
              }
              const labels = ["A","B","C","D"];
              // Numero giri = max serie forza del gruppo
              const numGiri = Math.max(...gruppo.map(g => g.ex.forza?.length || 0));

              rendered.push(
                <div key={`ss_${i}`} style={{ marginBottom:"14px", border:`2px solid ${program.color}`, borderRadius:"16px", overflow:"hidden" }}>
                  {/* Header superserie */}
                  <div style={{ background:`${program.color}20`, padding:"10px 14px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                      <div style={{ fontSize:"13px", fontWeight:"800", color:program.color }}>⚡ COMBO</div>
                      <div style={{ fontSize:"10px", color:colors.muted }}>{gruppo.map(g=>g.ex.name).join(" → ")}</div>
                    </div>
                    <div style={{ fontSize:"10px", color:colors.muted, fontWeight:"700" }}>{numGiri} giri</div>
                  </div>

                  {/* Avvicinamento — solo primo esercizio */}
                  {gruppo[0].ex.warmup && gruppo[0].ex.warmup.length > 0 && (
                    <div style={{ padding:"10px 14px", borderBottom:`1px solid ${colors.border}` }}>
                      <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px", fontWeight:"700" }}>Avvicinamento</div>
                      {gruppo[0].ex.warmup.map((w, si) => {
                        const key = `w_${gruppo[0].exIdx}_${si}`;
                        const isDone = serieCheck[key];
                        return (
                          <div key={si}>
                            <div onClick={()=>{ if(!isDone){setSerieCheck(p=>({...p,[key]:true})); setTimerKey(key); speak("Avvicinamento completato.");} else{setSerieCheck(p=>({...p,[key]:false})); if(timerKey===key)setTimerKey(null);} }}
                              style={{ display:"flex", alignItems:"center", gap:"10px", padding:"8px 12px", borderRadius:"10px", marginBottom:"4px", background:isDone?`${colors.success}15`:colors.surface, border:`1px solid ${isDone?colors.success+"50":colors.border}`, cursor:"pointer" }}>
                              <div style={{ width:"22px", height:"22px", borderRadius:"50%", border:`2px solid ${isDone?colors.success:colors.border}`, background:isDone?colors.success:"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                                {isDone && <span style={{ color:colors.bg, fontSize:"12px", fontWeight:"800" }}>✓</span>}
                              </div>
                              <div style={{ flex:1, fontSize:"13px" }}>{w.kg}{typeof w.kg==="number"?"kg":""} · {w.reps} rip.</div>
                              <div style={{ fontSize:"11px", color:colors.muted }}>Avvic. {si+1}</div>
                            </div>
                            {timerKey===key && isDone && <RecoveryTimer seconds={60} onDone={()=>setTimerKey(null)}/>}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Giri combo A→B→C */}
                  <div style={{ padding:"10px 14px" }}>
                    <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"10px", fontWeight:"700" }}>Serie — Giro completo A → B</div>
                    {Array.from({length: numGiri}, (_, gi) => {
                      // Il giro è completo quando tutti gli esercizi del gruppo hanno la serie gi spuntata
                      const allDone = gruppo.every(g => serieCheck[`f_${g.exIdx}_${gi}`]);
                      const girKey = `giro_${ssKey}_${gi}`;
                      const restSecs = parseInt(String(gruppo[0].ex.forza?.[gi]?.rest||"120").replace(/[^0-9]/g,""))||120;

                      return (
                        <div key={gi} style={{ marginBottom:"10px" }}>
                          {/* Esercizi del giro */}
                          <div style={{ background:allDone?`${colors.success}10`:colors.surface, borderRadius:"12px", padding:"10px", border:`1px solid ${allDone?colors.success+"40":colors.border}`, marginBottom:"4px" }}>
                            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"8px" }}>
                              <div style={{ fontSize:"12px", fontWeight:"800", color:allDone?colors.success:colors.text }}>Giro {gi+1}</div>
                              {allDone && <div style={{ fontSize:"10px", color:colors.success, fontWeight:"700" }}>✓ Completato</div>}
                            </div>
                            {gruppo.map(({ex: gex, exIdx: gIdx}, li) => {
                              const fKey = `f_${gIdx}_${gi}`;
                              const done = serieCheck[fKey];
                              const f = gex.forza?.[gi];
                              return (
                                <div key={li} onClick={()=>{
                                  if(!done){
                                    setSerieCheck(p=>({...p,[fKey]:true}));
                                    // Se tutti del giro completati → timer
                                    const newCheck = {...serieCheck,[fKey]:true};
                                    const tuttiDone = gruppo.every(g=>newCheck[`f_${g.exIdx}_${gi}`]);
                                    if(tuttiDone){ setTimerKey(girKey); speak(`Giro ${gi+1} completato! Recupero ${restSecs} secondi.`); }
                                    else { speak(`${labels[li]} completato. Ora ${labels[li+1]}.`); }
                                  } else {
                                    setSerieCheck(p=>({...p,[fKey]:false}));
                                    if(timerKey===girKey) setTimerKey(null);
                                  }
                                }} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"8px 10px", borderRadius:"8px", marginBottom:"4px", background:done?`${program.color}15`:colors.card, border:`1px solid ${done?program.color+"50":colors.border}`, cursor:"pointer" }}>
                                  <div style={{ width:"24px", height:"24px", borderRadius:"6px", background:done?program.color:`${program.color}20`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                                    <span style={{ fontSize:"11px", fontWeight:"800", color:done?colors.bg:program.color }}>{done?"✓":labels[li]}</span>
                                  </div>
                                  <div style={{ flex:1 }}>
                                    <div style={{ fontSize:"12px", fontWeight:"700" }}>{gex.name}</div>
                                    <div style={{ fontSize:"11px", color:colors.muted }}>{f?.kg}{f?.kg&&typeof f.kg==="number"?"kg":""} · {f?.reps} rip.</div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                          {/* Timer recupero dopo giro completo */}
                          {timerKey===girKey && allDone && <RecoveryTimer seconds={restSecs} onDone={()=>setTimerKey(null)}/>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
              i = j; continue;
            }

            // Esercizio normale
            rendered.push(
              <div key={exIdx} style={{ ...card, marginBottom:"12px", borderLeft:`3px solid ${program.color}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
                  <div style={{ fontSize:"15px", fontWeight:"800" }}>{ex.name}</div>
                  <button onClick={()=>setExNote(p=>({...p,[exIdx]:p[exIdx]!==undefined?undefined:""}))}
                    style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"8px", padding:"4px 10px", color:exNote[exIdx]!==undefined?colors.accent:colors.muted, fontSize:"13px", cursor:"pointer" }}>
                    📝
                  </button>
                </div>
                {exNote[exIdx]!==undefined && (
                  <input value={exNote[exIdx]} onChange={e=>setExNote(p=>({...p,[exIdx]:e.target.value}))}
                    placeholder="Note su questo esercizio..."
                    style={{ width:"100%", background:colors.surface, border:`1px solid ${colors.accent}40`, borderRadius:"8px", padding:"8px 12px", color:colors.text, fontSize:"13px", outline:"none", marginBottom:"12px" }}/>
                )}
                {/* Avvicinamento */}
                {ex.warmup && ex.warmup.length>0 && (
                  <div style={{ marginBottom:"12px" }}>
                    <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px", fontWeight:"700" }}>Avvicinamento</div>
                    {ex.warmup.map((w,si)=>{
                      const key=`w_${exIdx}_${si}`;
                      const isDone=serieCheck[key];
                      return (
                        <div key={si}>
                          <div onClick={()=>{ if(!serieCheck[key]){setSerieCheck(p=>({...p,[key]:true})); setTimerKey(key); speak("Serie completata. Recupero sessanta secondi.");} else{setSerieCheck(p=>({...p,[key]:false})); if(timerKey===key)setTimerKey(null);} }}
                            style={{ display:"flex", alignItems:"center", gap:"10px", padding:"10px 12px", borderRadius:"10px", marginBottom:"6px", background:isDone?`${colors.success}15`:colors.surface, border:`1px solid ${isDone?colors.success+"50":colors.border}`, cursor:"pointer" }}>
                            <div style={{ width:"24px", height:"24px", borderRadius:"50%", border:`2px solid ${isDone?colors.success:colors.border}`, background:isDone?colors.success:"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                              {isDone && <span style={{ color:colors.bg, fontSize:"12px", fontWeight:"800" }}>✓</span>}
                            </div>
                            <div style={{ flex:1, fontSize:"13px" }}>{w.kg}{typeof w.kg==="number"?"kg":""} · {w.reps} rip.</div>
                            <div style={{ fontSize:"11px", color:colors.muted }}>Avvic. {si+1}</div>
                          </div>
                          {timerKey===key && isDone && <RecoveryTimer seconds={60} onDone={()=>setTimerKey(null)}/>}
                        </div>
                      );
                    })}
                  </div>
                )}
                {/* Serie forza */}
                {ex.forza && ex.forza.length>0 && (
                  <div>
                    <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px", fontWeight:"700" }}>Serie</div>
                    {ex.forza.map((f,si)=>{
                      const key=`f_${exIdx}_${si}`;
                      const col2=program.color;
                      const done=serieCheck[key];
                      const restSecs=parseInt(String(f.rest||"120").replace(/[^0-9]/g,""))||120;
                      return (
                        <div key={si}>
                          <div onClick={()=>{ const k=`f_${exIdx}_${si}`; if(!serieCheck[k]){setSerieCheck(p=>({...p,[k]:true})); setTimerKey(k); speak(`Serie completata. Recupero ${restSecs} secondi`);} else{setSerieCheck(p=>({...p,[k]:false})); if(timerKey===k)setTimerKey(null);} }} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"10px 12px", borderRadius:"10px", marginBottom:"6px", background:done?`${col2}15`:colors.surface, border:`1px solid ${done?col2+"50":colors.border}`, cursor:"pointer" }}>
                            <div style={{ width:"24px", height:"24px", borderRadius:"50%", border:`2px solid ${done?col2:colors.border}`, background:done?col2:"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                              {done ? <span style={{ color:colors.bg, fontSize:"12px", fontWeight:"800" }}>✓</span> : <span style={{ color:colors.muted, fontSize:"11px", fontWeight:"700" }}>{si+1}</span>}
                            </div>
                            <div style={{ flex:1 }}>
                              <div style={{ fontSize:"15px", fontWeight:"800", color:done?col2:colors.text }}>{f.kg}{typeof f.kg==="number"?"kg":""}</div>
                              <div style={{ fontSize:"12px", color:colors.muted }}>{f.reps} rip. · {f.rest} rec.</div>
                            </div>
                            {done && <div style={{ fontSize:"11px", color:col2, fontWeight:"700" }}>✓</div>}
                          </div>
                          {timerKey===key && done && <RecoveryTimer seconds={restSecs} onDone={()=>setTimerKey(null)}/>}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
            i++;
          }
          return rendered;
        })()}
        <button onClick={()=>setFase("fine")} style={{ ...btnStyle("primary"), width:"100%", padding:"14px", fontSize:"15px", marginTop:"8px", marginBottom:"32px" }}>
          ✓ Concludi Sessione
        </button>
      </div>
    </div>
  );

  if (fase==="fine") {
    return (
    <div style={{ position:"fixed", inset:0, background:colors.bg, zIndex:200, overflowY:"auto" }}>
      <div style={{ padding:"24px", maxWidth:"480px", margin:"0 auto" }}>

        <div style={{ textAlign:"center", marginBottom:"24px", paddingTop:"20px" }}>
          <div style={{ fontSize:"48px", marginBottom:"8px" }}>🎯</div>
          <div style={{ fontSize:"22px", fontWeight:"800" }}>Sessione completata!</div>
          <div style={{ fontSize:"14px", color:colors.muted, marginTop:"4px" }}>{client.name} · {dateLabel}</div>
          {totaleSerieAll>0 && (
            <div style={{ fontSize:"13px", color:colors.accent, marginTop:"8px", fontWeight:"700" }}>
              {totaleCheck}/{totaleSerieAll} serie completate
            </div>
          )}
        </div>

        {/* Progressione automatica */}
        {progressSuggestions.length>0 && (
          <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${colors.success}` }}>
            <div style={{ fontSize:"13px", fontWeight:"700", color:colors.success, marginBottom:"10px" }}>🚀 Progressione suggerita</div>
            <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"10px" }}>Hai completato tutte le serie — pronto per aumentare!</div>
            {progressSuggestions.map((s,i)=>(
              <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:i<progressSuggestions.length-1?`1px solid ${colors.border}`:"none" }}>
                <div style={{ fontSize:"13px", fontWeight:"600" }}>{s.name}</div>
                <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                  <span style={{ fontSize:"13px", color:colors.muted }}>{s.maxKg}kg</span>
                  <span style={{ fontSize:"11px", color:colors.muted }}>→</span>
                  <span style={{ fontSize:"15px", fontWeight:"800", color:colors.success }}>{s.suggerito}kg</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Com'è andata */}
        <div style={{ ...card, marginBottom:"14px" }}>
          <div style={{ fontSize:"13px", fontWeight:"700", marginBottom:"12px" }}>Com'è andata la sessione?</div>
          <div style={{ display:"flex", gap:"8px", marginBottom:"16px" }}>
            {[{v:1,l:"😓"},{v:2,l:"😐"},{v:3,l:"🙂"},{v:4,l:"💪"},{v:5,l:"🔥"}].map(r=>(
              <button key={r.v} onClick={()=>setRating(r.v)} style={{ flex:1, padding:"12px 0", borderRadius:"10px", fontSize:"22px", border:`2px solid ${rating===r.v?colors.accent:colors.border}`, background:rating===r.v?`${colors.accent}15`:"transparent", cursor:"pointer" }}>{r.l}</button>
            ))}
          </div>
          <input value={nota} onChange={e=>setNota(e.target.value)} placeholder="Note post-sessione..."
            style={{ width:"100%", background:colors.surface, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"12px", color:colors.text, fontSize:"14px", outline:"none", marginBottom:"8px" }}/>
          <div style={{ display:"flex", alignItems:"center", gap:"6px", marginBottom:"4px" }}>
            <span style={{ fontSize:"11px", color:colors.orange, fontWeight:"700" }}>🔒 Nota privata PT</span>
          </div>
          <input value={notaPT} onChange={e=>setNotaPT(e.target.value)} placeholder="Annotazioni private (solo tu le vedi)..."
            style={{ width:"100%", background:colors.surface, border:`1px solid ${colors.orange}40`, borderRadius:"10px", padding:"12px", color:colors.text, fontSize:"14px", outline:"none" }}/>
        </div>

        {/* Pagamento */}
        <div style={{ ...card, marginBottom:"24px" }}>
          <div style={{ fontSize:"13px", fontWeight:"700", marginBottom:"14px" }}>Pagamento</div>
          <div style={{ display:"flex", gap:"8px", marginBottom:"14px" }}>
            {TARIFFE.map(t=>(
              <button key={t} onClick={()=>setTariffa(t)} style={{ flex:1, padding:"10px 0", borderRadius:"10px", border:`1px solid ${tariffa===t?colors.accent:colors.border}`, background:tariffa===t?`${colors.accent}15`:"transparent", color:tariffa===t?colors.accent:colors.muted, fontWeight:"700", fontSize:"14px", cursor:"pointer" }}>€{t}</button>
            ))}
          </div>
          <div style={{ display:"flex", gap:"8px" }}>
            {[{v:true,l:"✓ Pagato ora"},{v:false,l:"⏳ Fine mese"}].map(opt=>(
              <button key={String(opt.v)} onClick={()=>setPagato(opt.v)} style={{ flex:1, padding:"10px", borderRadius:"10px", border:`1px solid ${pagato===opt.v?colors.accent:colors.border}`, background:pagato===opt.v?`${colors.accent}15`:"transparent", color:pagato===opt.v?colors.accent:colors.muted, fontWeight:"700", fontSize:"13px", cursor:"pointer" }}>{opt.l}</button>
            ))}
          </div>
        </div>

        <div style={{ display:"flex", gap:"10px", paddingBottom:"32px" }}>
          <button onClick={()=>setFase("workout")} style={{ ...btnStyle("ghost"), flex:1 }}>← Torna</button>
          <button onClick={salva} style={{ ...btnStyle("primary"), flex:2, padding:"14px", fontSize:"15px" }}>Salva ✓</button>
        </div>
      </div>
    </div>
  );}

  return null;
}

// ─── SCHEDA CARDIO ────────────────────────────────────────────────────────────
const TIPI_CORSA = {
  "fondo_lento":    { label:"Fondo Lento",      color:"#2ED573", emoji:"🟢", desc:"Ritmo confortevole, conversazione facile" },
  "progressivo":    { label:"Progressivo",      color:"#FF9F43", emoji:"🟡", desc:"Inizia lento, finisce a ritmo gara" },
  "ripetute":       { label:"Ripetute",          color:"#FF4757", emoji:"🔴", desc:"Intervalli veloci con recupero" },
  "collinare":      { label:"Collinare",         color:"#C9B1FF", emoji:"🟣", desc:"Dislivello per forza e resistenza" },
  "ritmo_gara":     { label:"Ritmo Gara",        color:"#E8FF47", emoji:"🟡", desc:"Al ritmo obiettivo della gara" },
  "scarico":        { label:"Scarico",           color:"#74B9FF", emoji:"🔵", desc:"Molto leggero, recupero attivo" },
  "benessere":      { label:"Benessere",         color:"#A8E6CF", emoji:"⚪", desc:"Ritmo libero, goditi la corsa" },
};

// ─── PERFORMANCE ELITE SYSTEM ─────────────────────────────────────────────────
const ELITE_PALESTRA = [
  { id:"panca",    nome:"Panca Piana",       moltiplicatore:1.0, rip:4,  icon:"🏋️", desc:"Il benchmark assoluto" },
  { id:"lat",      nome:"Lat Machine",       moltiplicatore:0.9, rip:4,  icon:"💪", desc:"0.9× il peso corporeo" },
  { id:"stacco",   nome:"Stacco da Terra",   moltiplicatore:1.3, rip:4,  icon:"⚡", desc:"Catena posteriore dominante" },
  { id:"squat",    nome:"Squat",             moltiplicatore:1.1, rip:4,  icon:"🦵", desc:"Gambe più forti del busto" },
  { id:"rematore", nome:"Rematore",          moltiplicatore:0.7, rip:8,  icon:"🚣", desc:"Volume · presa bilaterale" },
  { id:"military", nome:"Military Press",    moltiplicatore:0.6, rip:4,  icon:"🎯", desc:"Spalle · 60% del peso" },
];

const ELITE_CORSA = [
  { id:"5km",  nome:"5 km",  standard:"5:30/km", desc:"Senza fermarsi · ritmo costante",    icon:"🟢" },
  { id:"10km", nome:"10 km", standard:"6:00/km", desc:"Fondo lungo · aerobico puro",         icon:"🔵" },
  { id:"fc",   nome:"FC Fondo", standard:"<140bpm", desc:"Frequenza cardiaca fondo lento",   icon:"❤️" },
];

const KG_ELITE_VALS = ["20","22.5","25","27.5","30","32.5","35","37.5","40","42.5","45","47.5","50","52.5","55","57.5","60","62.5","65","67.5","70","72.5","75","77.5","80","82.5","85","87.5","90","92.5","95","100","105","110","115","120","125","130","140","150","160","180","200"];

function generateAttestato(client, esercizio, kg, rip, data, superElite, tuttiEsercizi) {
  const w = window.open("","_blank");
  if (!w) return;
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8">
  <title>Attestato ${superElite?"Super Elite":"Elite"} - ${client.name}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700;800&display=swap');
    *{margin:0;padding:0;box-sizing:border-box;}
    body{font-family:'DM Sans',sans-serif;background:#0A0A0F;color:#F0F0F8;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:20px;}
    .card{background:#0A0A0F;border:${superElite?"3px solid #E8FF47":"2px solid #252535"};border-radius:24px;padding:48px;max-width:520px;width:100%;text-align:center;position:relative;}
    .badge{font-size:64px;margin-bottom:16px;}
    .brand{font-size:13px;font-weight:700;color:#7070A0;letter-spacing:3px;text-transform:uppercase;margin-bottom:32px;}
    .brand span{color:#E8FF47;}
    .title{font-size:13px;font-weight:700;color:#7070A0;letter-spacing:2px;text-transform:uppercase;margin-bottom:8px;}
    .name{font-size:32px;font-weight:800;margin-bottom:32px;}
    .divider{width:60px;height:3px;background:#E8FF47;margin:0 auto 32px;border-radius:2px;}
    .exercise{font-size:22px;font-weight:800;color:#E8FF47;margin-bottom:12px;}
    .result{font-size:15px;color:#7070A0;margin-bottom:32px;}
    .result strong{color:#F0F0F8;font-size:36px;display:block;margin:4px 0;}
    .all-list{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:32px;text-align:left;}
    .all-item{background:#1A1A26;border-radius:10px;padding:10px 14px;border-left:3px solid #E8FF47;}
    .all-item .ex{font-size:11px;color:#7070A0;}
    .all-item .kg{font-size:15px;font-weight:800;color:#E8FF47;}
    .date{font-size:13px;color:#7070A0;margin-bottom:16px;}
    .pt{font-size:14px;font-weight:700;}
    .pt small{display:block;font-size:11px;color:#7070A0;font-weight:400;margin-top:2px;}
    .standard{font-size:11px;color:#7070A0;margin-top:24px;padding-top:16px;border-top:1px solid #252535;line-height:1.6;}
    @media print{body{background:#0A0A0F;}}
  </style></head><body>
  <div class="card">
    <div class="badge">${superElite?"👑":"🥇"}</div>
    <div class="brand">PT<span>COACH</span> · Luigi Martinelli</div>
    <div class="title">${superElite?"Super Elite · Tutti gli Standard":"Performance Elite"}</div>
    <div class="name">${client.name}</div>
    <div class="divider"></div>
    ${superElite ? `
      <div style="color:#E8FF47;font-size:20px;margin-bottom:8px;">★ ★ ★ ★ ★ ★</div>
      <div class="exercise">Ha raggiunto tutti gli Standard Elite</div>
      <div class="all-list">${tuttiEsercizi.map(e=>`<div class="all-item"><div class="ex">${e.nome}</div><div class="kg">${e.kg}kg × ${e.rip} rip.</div></div>`).join("")}</div>
    ` : `
      <div class="exercise">${esercizio}</div>
      <div class="result">Standard Elite raggiunto<strong>${kg}kg × ${rip} rip.</strong></div>
    `}
    <div class="date">📅 ${data}</div>
    <div class="pt">Luigi Martinelli<small>Personal Trainer · Metodo Performance</small></div>
    <div class="standard">Standard Metodo Performance Elite · Benchmark: peso corporeo × moltiplicatore × 4 ripetizioni</div>
  </div>
  <script>window.onload=()=>window.print();</script>
  </body></html>`);
  w.document.close();
}

function PerformanceElite({ client, onUpdateClient }) {
  const pesoKg = parseFloat(String(client.weight||"0").replace(/[^0-9.]/g,""))||0;
  const tests  = client.performanceTests || {};
  const [tab, setTab]         = useState("palestra");
  const [editing, setEditing] = useState(null);
  const [pickerVal, setPickerVal] = useState("60");

  const saveTest = (id, valore) => {
    const newTests = { ...tests, [id]:{ valore, data: new Date().toLocaleDateString("it-IT",{day:"2-digit",month:"short",year:"numeric"}) }};
    onUpdateClient({ ...client, performanceTests: newTests });
    setEditing(null);
  };

  const getStd = (m) => pesoKg>0 ? Math.round(pesoKg*m/2.5)*2.5 : null;
  const getLivello = (kg, std) => { if(!std||!kg) return "base"; const p=(kg/std)*100; return p>=100?"elite":p>=70?"performance":"base"; };
  const getLivelloColor = (l) => l==="elite"?colors.success:l==="performance"?colors.orange:"#FF4757";
  const getLivelloLabel = (l) => l==="elite"?"🥇 Elite":l==="performance"?"🥈 Performance":"🥉 Base";

  const completatiPalestra = ELITE_PALESTRA.filter(e=>{ const s=getStd(e.moltiplicatore); const v=parseFloat(tests[e.id]?.valore||0); return s&&v>=s; }).length;
  const superElite = completatiPalestra === ELITE_PALESTRA.length;

  return (
    <div>
      {/* Super Elite */}
      {superElite && (
        <div style={{ ...card, marginBottom:"16px", border:`2px solid ${colors.accent}`, textAlign:"center", padding:"20px" }}>
          <div style={{ fontSize:"40px", marginBottom:"6px" }}>👑</div>
          <div style={{ fontSize:"18px", fontWeight:"800", color:colors.accent }}>SUPER ELITE</div>
          <div style={{ fontSize:"12px", color:colors.muted, marginTop:"4px", marginBottom:"12px" }}>Tutti gli standard raggiunti!</div>
          <button onClick={()=>{ const tutti=ELITE_PALESTRA.map(e=>({nome:e.nome,kg:tests[e.id]?.valore||"—",rip:e.rip})); generateAttestato(client,"","","",new Date().toLocaleDateString("it-IT",{day:"2-digit",month:"long",year:"numeric"}),true,tutti); }} style={{ ...btnStyle("primary"), fontSize:"13px" }}>👑 Stampa Attestato Super Elite</button>
        </div>
      )}

      {pesoKg===0 && (
        <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${colors.orange}` }}>
          <div style={{ fontSize:"13px", color:colors.orange, fontWeight:"700" }}>⚠️ Inserisci il peso nella tab Info per calcolare gli standard</div>
        </div>
      )}

      {/* Tab */}
      <div style={{ display:"flex", background:colors.card, borderRadius:"12px", padding:"4px", marginBottom:"18px", border:`1px solid ${colors.border}` }}>
        {[{v:"palestra",l:"🏋️ Palestra"},{v:"corsa",l:"🏃 Corsa"}].map(t=>(
          <button key={t.v} onClick={()=>setTab(t.v)} style={{ flex:1, padding:"10px", borderRadius:"9px", border:"none", cursor:"pointer", fontWeight:"700", fontSize:"13px", background:tab===t.v?colors.accent:"transparent", color:tab===t.v?colors.bg:colors.muted }}>{t.l}</button>
        ))}
      </div>

      {/* Progresso generale */}
      <div style={{ ...card, marginBottom:"16px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"8px" }}>
          <div style={{ fontSize:"13px", fontWeight:"700" }}>Progressione Elite</div>
          <div style={{ fontSize:"13px", fontWeight:"800", color:colors.accent }}>{completatiPalestra}/{ELITE_PALESTRA.length}</div>
        </div>
        <div style={{ height:"8px", background:colors.border, borderRadius:"4px", overflow:"hidden" }}>
          <div style={{ height:"100%", background:colors.accent, borderRadius:"4px", transition:"width 0.5s", width:`${(completatiPalestra/ELITE_PALESTRA.length)*100}%` }}/>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:"6px" }}>
          <div style={{ fontSize:"10px", color:"#FF4757" }}>🥉 Base</div>
          <div style={{ fontSize:"10px", color:colors.orange }}>🥈 Performance</div>
          <div style={{ fontSize:"10px", color:colors.success }}>🥇 Elite</div>
        </div>
      </div>

      {/* Test palestra */}
      {tab==="palestra" && ELITE_PALESTRA.map(e=>{
        const std = getStd(e.moltiplicatore);
        const test = tests[e.id];
        const kgVal = test?.valore ? parseFloat(test.valore) : 0;
        const livello = getLivello(kgVal, std);
        const livColor = getLivelloColor(livello);
        const pct = std && kgVal ? Math.min((kgVal/std)*100, 100) : 0;
        const mancano = std && kgVal ? Math.max(std-kgVal,0) : std;
        const isElite = livello==="elite";

        return (
          <div key={e.id} style={{ ...card, marginBottom:"12px", borderLeft:`3px solid ${livColor}` }}>
            <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"14px" }}>
              <div style={{ fontSize:"26px" }}>{e.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:"15px", fontWeight:"800" }}>{e.nome}</div>
                <div style={{ fontSize:"11px", color:colors.muted }}>{e.rip} rip. · {e.desc}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:"11px", fontWeight:"700", color:livColor }}>{getLivelloLabel(livello)}</div>
                {test?.data && <div style={{ fontSize:"10px", color:colors.muted }}>{test.data}</div>}
              </div>
            </div>

            {/* Barra 3 livelli */}
            {std && (
              <div style={{ marginBottom:"14px" }}>
                <div style={{ position:"relative", height:"20px", borderRadius:"10px", overflow:"hidden", background:colors.border, marginBottom:"6px" }}>
                  <div style={{ position:"absolute", left:0, top:0, width:"70%", height:"100%", background:"rgba(255,71,87,0.25)" }}/>
                  <div style={{ position:"absolute", left:"70%", top:0, width:"30%", height:"100%", background:"rgba(255,159,67,0.25)" }}/>
                  <div style={{ position:"absolute", left:0, top:0, height:"100%", width:`${pct}%`, background:livColor, borderRadius:"10px", transition:"width 0.5s" }}/>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:"10px", color:colors.muted }}>
                  <span>0kg</span>
                  <span style={{ color:colors.orange }}>{Math.round(std*0.7)}kg</span>
                  <span style={{ color:colors.success }}>🏆 {std}kg</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:"10px" }}>
                  <div>
                    <div style={{ fontSize:"11px", color:colors.muted }}>Attuale</div>
                    <div style={{ fontSize:"20px", fontWeight:"800", color:livColor }}>{kgVal>0?`${kgVal}kg`:"—"}</div>
                  </div>
                  {!isElite && std && mancano>0 && (
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:"11px", color:colors.muted }}>Mancano all'Elite</div>
                      <div style={{ fontSize:"20px", fontWeight:"800", color:colors.accent }}>-{mancano}kg</div>
                    </div>
                  )}
                  {isElite && <div style={{ fontSize:"13px", color:colors.success, fontWeight:"700" }}>✓ Standard raggiunto!</div>}
                </div>
              </div>
            )}

            {/* Picker o bottoni */}
            {editing===e.id ? (
              <div>
                <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"8px", fontWeight:"600", textAlign:"center" }}>Seleziona kg × {e.rip} rip.</div>
                <div style={{ display:"flex", justifyContent:"center", marginBottom:"12px" }}>
                  <ScrollPicker value={pickerVal} onChange={setPickerVal} values={KG_ELITE_VALS} color={colors.accent}/>
                </div>
                <div style={{ display:"flex", gap:"8px" }}>
                  <button onClick={()=>setEditing(null)} style={{ ...btnStyle("ghost"), flex:1 }}>Annulla</button>
                  <button onClick={()=>saveTest(e.id, pickerVal)} style={{ ...btnStyle("primary"), flex:2 }}>Salva risultato</button>
                </div>
              </div>
            ) : (
              <div style={{ display:"flex", gap:"8px" }}>
                <button onClick={()=>{ setEditing(e.id); setPickerVal(test?.valore||"60"); }} style={{ ...btnStyle("ghost"), flex:1, fontSize:"12px" }}>
                  {test?.valore ? "Aggiorna" : "Inserisci"}
                </button>
                {isElite && (
                  <button onClick={()=>generateAttestato(client, e.nome, kgVal, e.rip, test.data, false, [])} style={{ ...btnStyle("primary"), flex:1, fontSize:"12px" }}>
                    🥇 Attestato
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Test corsa */}
      {tab==="corsa" && ELITE_CORSA.map(e=>{
        const test = tests[e.id];
        const raggiunto = !!test?.valore;
        return (
          <div key={e.id} style={{ ...card, marginBottom:"12px", borderLeft:`3px solid ${raggiunto?colors.success:colors.border}` }}>
            <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"12px" }}>
              <div style={{ fontSize:"26px" }}>{e.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:"15px", fontWeight:"800" }}>{e.nome}</div>
                <div style={{ fontSize:"11px", color:colors.muted }}>{e.desc}</div>
                <div style={{ fontSize:"12px", color:colors.accent, fontWeight:"700", marginTop:"2px" }}>Standard: {e.standard}</div>
              </div>
              {raggiunto && <div style={{ textAlign:"right" }}><div style={{ fontSize:"11px", fontWeight:"700", color:colors.success }}>🥇 Elite</div><div style={{ fontSize:"10px", color:colors.muted }}>{test.data}</div></div>}
            </div>
            {raggiunto && <div style={{ fontSize:"16px", fontWeight:"800", color:colors.success, marginBottom:"10px", textAlign:"center" }}>{test.valore}</div>}
            {editing===e.id ? (
              <div>
                <input value={pickerVal} onChange={x=>setPickerVal(x.target.value)} placeholder={e.id==="fc"?"es. 135bpm":"es. 5:20/km"} autoFocus
                  style={{ width:"100%", background:colors.surface, border:`1px solid ${colors.accent}`, borderRadius:"8px", padding:"10px 14px", color:colors.text, fontSize:"14px", outline:"none", marginBottom:"10px" }}/>
                <div style={{ display:"flex", gap:"8px" }}>
                  <button onClick={()=>setEditing(null)} style={{ ...btnStyle("ghost"), flex:1 }}>Annulla</button>
                  <button onClick={()=>saveTest(e.id, pickerVal)} style={{ ...btnStyle("primary"), flex:2 }}>Salva</button>
                </div>
              </div>
            ) : (
              <button onClick={()=>{ setEditing(e.id); setPickerVal(test?.valore||""); }} style={{ ...btnStyle("ghost"), width:"100%", fontSize:"12px" }}>
                {test?.valore ? "Aggiorna risultato" : "Inserisci risultato test"}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── TAB MEDICO ───────────────────────────────────────────────────────────────
const PATOLOGIE_COMUNI = [
  "Diabete tipo 1","Diabete tipo 2","Ipertensione","Ipotensione",
  "Problemi cardiaci","Asma","Ernia del disco","Protrusione discale",
  "Artrite/Artrosi","Osteoporosi","Tiroide","Colesterolo alto",
  "Obesità","Ansia/Depressione","Epilessia","Reflusso gastrico",
];

const INTOLLERANZE_COMUNI = [
  "Glutine (celiachia)","Lattosio","Nichel","Uova","Frutta a guscio",
  "Pesce/Crostacei","Soia","Arachidi","Fruttosio","Istamina",
];

// ─── TAB PRIMA SESSIONE ───────────────────────────────────────────────────────
function PrimaSessioneTab({ client, onUpdateClient }) {
  const col = colors.accent;
  const [editing, setEditing] = useState(false);
  const ps = client.primaSessione || {};

  const [form, setForm] = useState({
    // VISIONE
    visioneCoach:       ps.visioneCoach || "",
    visioneCliente:     ps.visioneCliente || "",
    gap:                ps.gap || "",
    // IMPEGNO
    motivazione:        ps.motivazione || "5",
    metaProgramma:      ps.metaProgramma || "verso",
    resistenze:         ps.resistenze || "",
    sistemRapp:         ps.sistemRapp || "visivo",
    interno_esterno:    ps.interno_esterno || "interno",
    generale_specifico: ps.generale_specifico || "generale",
    proattivo_reattivo: ps.proattivo_reattivo || "proattivo",
    uguale_diverso:     ps.uguale_diverso || "uguale",
    rif_temporale:      ps.rif_temporale || "futuro",
    paroleChiave:       ps.paroleChiave || "",
    paroleEvitare:      ps.paroleEvitare || "",
    // STRUTTURA
    obiettivoFisico:    ps.obiettivoFisico || "",
    obiettivoProf:      ps.obiettivoProf || "",
    frequenza:          ps.frequenza || "3",
    programmaAssegnato: ps.programmaAssegnato || "",
    note:               ps.note || "",
    dataSessione:       ps.dataSessione || new Date().toLocaleDateString("it-IT"),
  });

  const set = (k,v) => setForm(p=>({...p,[k]:v}));

  const save = () => {
    onUpdateClient({ ...client, primaSessione: form });
    setEditing(false);
  };

  const metaMap = {
    verso:    { label:"→ VERSO",    desc:"Motivato dai risultati e dai guadagni",   col:colors.success },
    via_da:   { label:"← VIA DA",   desc:"Motivato dall'evitare problemi e dolori", col:colors.danger  },
  };
  const sistMap = {
    visivo:     "👁 Visivo — pensa per immagini, usa 'vedo, immagino, chiaro'",
    auditivo:   "👂 Auditivo — pensa per suoni, usa 'sento, risuona, mi dice'",
    cinest:     "✋ Cinestesico — pensa per sensazioni, usa 'sento, tocco, peso'",
  };

  const campo = (label, key, type="text", opts=null) => (
    <div style={{ marginBottom:"12px" }}>
      <div style={{ fontSize:"10px", color:colors.muted, fontWeight:"700", textTransform:"uppercase", letterSpacing:"1px", marginBottom:"6px" }}>{label}</div>
      {type==="textarea" ? (
        editing ?
          <textarea value={form[key]} onChange={e=>set(key,e.target.value)}
            style={{ width:"100%", background:colors.surface, border:`1px solid ${col}40`, borderRadius:"8px", padding:"10px", color:colors.text, fontSize:"13px", outline:"none", minHeight:"70px", resize:"vertical" }}/>
          : <div style={{ fontSize:"13px", color:form[key]?colors.text:colors.muted, background:colors.surface, borderRadius:"8px", padding:"10px", minHeight:"40px", lineHeight:"1.5" }}>{form[key] || "—"}</div>
      ) : type==="select" ? (
        editing ?
          <select value={form[key]} onChange={e=>set(key,e.target.value)}
            style={{ width:"100%", background:colors.surface, border:`1px solid ${col}40`, borderRadius:"8px", padding:"10px", color:colors.text, fontSize:"13px", outline:"none" }}>
            {opts.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
          </select>
          : <div style={{ fontSize:"13px", color:col, fontWeight:"700", background:colors.surface, borderRadius:"8px", padding:"10px" }}>{opts?.find(o=>o.v===form[key])?.l || form[key]}</div>
      ) : type==="range" ? (
        <div>
          {editing && <input type="range" min="1" max="10" value={form[key]} onChange={e=>set(key,e.target.value)} style={{ width:"100%", accentColor:col }}/>}
          <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
            <div style={{ width:`${form[key]*10}%`, height:"8px", background:col, borderRadius:"4px", transition:"width 0.3s" }}/>
            <div style={{ fontSize:"14px", fontWeight:"800", color:col }}>{form[key]}/10</div>
          </div>
        </div>
      ) : (
        editing ?
          <input value={form[key]} onChange={e=>set(key,e.target.value)}
            style={{ width:"100%", background:colors.surface, border:`1px solid ${col}40`, borderRadius:"8px", padding:"10px", color:colors.text, fontSize:"13px", outline:"none" }}/>
          : <div style={{ fontSize:"13px", color:form[key]?colors.text:colors.muted, background:colors.surface, borderRadius:"8px", padding:"10px" }}>{form[key] || "—"}</div>
      )}
    </div>
  );

  const meta = (label, key, opts) => (
    <div style={{ marginBottom:"8px" }}>
      <div style={{ fontSize:"10px", color:colors.muted, fontWeight:"700", marginBottom:"4px" }}>{label}</div>
      {editing ? (
        <div style={{ display:"flex", gap:"6px" }}>
          {opts.map(o=>(
            <button key={o.v} onClick={()=>set(key,o.v)} style={{ flex:1, padding:"6px", borderRadius:"8px", border:`1px solid ${form[key]===o.v?col:colors.border}`, background:form[key]===o.v?`${col}20`:colors.surface, color:form[key]===o.v?col:colors.muted, fontSize:"11px", fontWeight:"700", cursor:"pointer" }}>
              {o.l}
            </button>
          ))}
        </div>
      ) : (
        <div style={{ fontSize:"12px", fontWeight:"700", color:col, background:`${col}15`, borderRadius:"8px", padding:"6px 10px" }}>
          {opts.find(o=>o.v===form[key])?.l || form[key]}
        </div>
      )}
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div style={{ ...card, marginBottom:"14px", borderTop:`3px solid ${col}` }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontSize:"14px", fontWeight:"800", marginBottom:"2px" }}>🧠 Prima Sessione · Protocollo PT+PNL</div>
            <div style={{ fontSize:"11px", color:colors.muted }}>{form.dataSessione}</div>
          </div>
          <button onClick={()=>editing?save():setEditing(true)} style={{ background:editing?colors.success:col, border:"none", borderRadius:"10px", padding:"8px 16px", fontSize:"12px", fontWeight:"800", color:colors.bg, cursor:"pointer" }}>
            {editing ? "💾 Salva" : "✏️ Modifica"}
          </button>
        </div>
      </div>

      {/* SEZIONE 1 — VISIONE */}
      <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${col}` }}>
        <div style={{ fontSize:"12px", fontWeight:"800", color:col, marginBottom:"12px", textTransform:"uppercase", letterSpacing:"1px" }}>👁 VISIONE</div>
        {campo("Cosa vedi TU per questo cliente", "visioneCoach", "textarea")}
        {campo("Cosa vede LUI di sé — obiettivo dichiarato", "visioneCliente", "textarea")}
        {campo("Gap tra le due visioni — note", "gap", "textarea")}
      </div>

      {/* SEZIONE 2 — IMPEGNO · META PROGRAMMI */}
      <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${colors.orange}` }}>
        <div style={{ fontSize:"12px", fontWeight:"800", color:colors.orange, marginBottom:"12px", textTransform:"uppercase", letterSpacing:"1px" }}>⚡ IMPEGNO · PROFILO PNL</div>

        {/* Motivazione */}
        <div style={{ marginBottom:"12px" }}>
          <div style={{ fontSize:"10px", color:colors.muted, fontWeight:"700", textTransform:"uppercase", letterSpacing:"1px", marginBottom:"6px" }}>Livello motivazione iniziale</div>
          {campo("", "motivazione", "range")}
        </div>

        {/* Meta programmi */}
        {meta("Via Da / Verso", "metaProgramma", [
          {v:"verso",  l:"→ VERSO · motivato dai risultati"},
          {v:"via_da", l:"← VIA DA · motivato dall'evitare"},
          {v:"misto",  l:"↔ MISTO"},
        ])}

        {/* Box comunicazione */}
        {!editing && form.metaProgramma && (
          <div style={{ background:form.metaProgramma==="verso"?`${colors.success}15`:`${colors.danger}15`, borderRadius:"10px", padding:"10px", marginBottom:"10px", borderLeft:`3px solid ${form.metaProgramma==="verso"?colors.success:colors.danger}` }}>
            <div style={{ fontSize:"11px", fontWeight:"700", color:form.metaProgramma==="verso"?colors.success:colors.danger, marginBottom:"4px" }}>
              {form.metaProgramma==="verso" ? "Come comunicare:" : "Come comunicare:"}
            </div>
            <div style={{ fontSize:"11px", color:colors.muted, lineHeight:"1.5" }}>
              {form.metaProgramma==="verso"
                ? "Usa parole di guadagno e risultato: 'Otterrai, raggiungerai, avrai, vedrai migliorare...'"
                : "Usa parole di protezione: 'Eviterai, non sentirai più, ti libererai, supererai...'"}
            </div>
          </div>
        )}

        {meta("Sistema Rappresentazionale", "sistemRapp", [
          {v:"visivo",   l:"👁 Visivo"},
          {v:"auditivo", l:"👂 Auditivo"},
          {v:"cinest",   l:"✋ Cinestesico"},
        ])}

        {meta("Interno / Esterno", "interno_esterno", [
          {v:"interno",  l:"🧭 Interno · si motiva da solo"},
          {v:"esterno",  l:"👥 Esterno · cerca validazione"},
        ])}

        {meta("Generale / Specifico", "generale_specifico", [
          {v:"generale",  l:"🔭 Generale · visione d'insieme"},
          {v:"specifico", l:"🔬 Specifico · vuole i dettagli"},
        ])}

        {meta("Proattivo / Reattivo", "proattivo_reattivo", [
          {v:"proattivo", l:"⚡ Proattivo · agisce subito"},
          {v:"reattivo",  l:"⏳ Reattivo · aspetta e valuta"},
        ])}

        {meta("Uguale / Diverso", "uguale_diverso", [
          {v:"uguale",  l:"🔁 Uguale · ama la routine"},
          {v:"diverso", l:"🔀 Diverso · vuole varietà"},
        ])}

        {meta("Riferimento Temporale", "rif_temporale", [
          {v:"passato", l:"◀ Passato"},
          {v:"presente",l:"⏺ Presente"},
          {v:"futuro",  l:"▶ Futuro"},
        ])}

        <div style={{ height:"1px", background:colors.border, margin:"12px 0" }}/>
        {campo("Parole chiave da USARE con questo cliente", "paroleChiave", "textarea")}
        {campo("Parole da EVITARE con questo cliente", "paroleEvitare", "textarea")}
        {campo("Resistenze e blocchi identificati", "resistenze", "textarea")}
      </div>

      {/* SEZIONE 3 — STRUTTURA */}
      <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${colors.blue}` }}>
        <div style={{ fontSize:"12px", fontWeight:"800", color:colors.blue, marginBottom:"12px", textTransform:"uppercase", letterSpacing:"1px" }}>🏋️ STRUTTURA</div>
        {campo("Obiettivo fisico dichiarato", "obiettivoFisico", "textarea")}
        {campo("Obiettivo profondo reale", "obiettivoProf", "textarea")}
        {campo("Frequenza settimanale concordata", "frequenza", "select", [
          {v:"1",l:"1 volta/settimana"},{v:"2",l:"2 volte/settimana"},
          {v:"3",l:"3 volte/settimana"},{v:"4",l:"4 volte/settimana"},
          {v:"5",l:"5 volte/settimana"},
        ])}
        {campo("Programma assegnato", "programmaAssegnato")}
        {campo("Note finali sessione", "note", "textarea")}
      </div>

      {editing && (
        <button onClick={save} style={{ ...card, width:"100%", background:colors.success, border:"none", borderRadius:"12px", padding:"14px", fontSize:"14px", fontWeight:"800", color:colors.bg, cursor:"pointer", marginBottom:"20px" }}>
          💾 Salva Prima Sessione
        </button>
      )}
    </div>
  );
}

// ─── TAB NUTRIZIONE ───────────────────────────────────────────────────────────
function NutrizioneTab({ client }) {
  const [vistaAttiva, setVistaAttiva] = useState("settimana");
  const peso = parseFloat(String(client.weight||"0").replace(/[^0-9.]/g,"")) || 0;
  const eta  = client.age || 0;
  const col  = colors.accent;

  const protMin = peso > 0 ? Math.round(peso * 1.4) : null;
  const protMax = peso > 0 ? Math.round(peso * 1.8) : null;

  // Settimana tipo Luigi
  const settimana = [
    {
      giorno:"LUNEDÌ", tag:"🏋️ Allenamento 18:45", tagCol:colors.danger,
      note:"Giorno di allenamento — più carboidrati a pranzo per caricare i muscoli",
      pasti:[
        { ora:"7:45 · Colazione", icona:"🍳", piatto:"Uova strapazzate con verdure", dettaglio:"3 uova intere + 2 albumi strapazzati · spinaci saltati · 1 fetta pane integrale tostato · caffè senza zucchero", prot:"35g", carb:"20g", grassi:"18g", kcal:"380" },
        { ora:"7:30 · Prima colazione", icona:"💊", piatto:"Integratori mattina", dettaglio:"Collagene 10g in acqua tiepida · poi Vitamina B12 · Acido Folico", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"12:30 · Pranzo", icona:"🍗", piatto:"Pollo + riso integrale + verdure", dettaglio:"200g petto di pollo alla griglia · 100g riso integrale cotto · insalata mista con olio EVO · 1 frutto di stagione", prot:"52g", carb:"75g", grassi:"12g", kcal:"610" },
        { ora:"12:30 · Integratori", icona:"💊", piatto:"Integratori pranzo", dettaglio:"Vitamina D3+K2 · Omega 3 · Vitamina C · Vitamina E", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"18:15 · Pre-allenamento", icona:"⚡", piatto:"L-Carnitina + Leucina", dettaglio:"30 minuti prima della sessione con acqua", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"Post-allenamento", icona:"💪", piatto:"Shaker proteico post sessione", dettaglio:"Whey Protein 25-30g + Creatina 5g in acqua o latte scremato", prot:"28g", carb:"5g", grassi:"2g", kcal:"150" },
        { ora:"20:00 · Cena", icona:"🐟", piatto:"Salmone + patate dolci + broccoli", dettaglio:"200g salmone al forno · 150g patate dolci al forno · broccoli saltati con aglio e olio EVO", prot:"44g", carb:"40g", grassi:"20g", kcal:"540" },
        { ora:"22:00 · Sera", icona:"💊", piatto:"Integratori sera", dettaglio:"Magnesio 300mg · Zinco 20mg (lontano da latticini)", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
      ],
      totProt:"159g", totCarb:"140g", totKcal:"1680"
    },
    {
      giorno:"MARTEDÌ", tag:"🚶 Riposo attivo", tagCol:colors.blue,
      note:"Giorno di recupero — proteine alte, carboidrati moderati",
      pasti:[
        { ora:"7:30 · Prima colazione", icona:"💊", piatto:"Integratori mattina", dettaglio:"Collagene 10g in acqua tiepida · Vitamina B12 · Acido Folico", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"7:45 · Colazione", icona:"🍳", piatto:"Frittata + avocado + pane integrale", dettaglio:"3 uova frittata al forno · ½ avocado · 1 fetta pane integrale · caffè", prot:"30g", carb:"18g", grassi:"22g", kcal:"390" },
        { ora:"12:30 · Pranzo", icona:"🐄", piatto:"Manzo + legumi + verdure", dettaglio:"150g fettina di manzo ai ferri · 80g lenticchie cotte · insalata di pomodori e cetrioli · olio EVO", prot:"48g", carb:"35g", grassi:"14g", kcal:"460" },
        { ora:"12:30 · Integratori", icona:"💊", piatto:"Integratori pranzo", dettaglio:"Vitamina D3+K2 · Omega 3 · Vitamina C", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"20:00 · Cena", icona:"🍤", piatto:"Gamberi + quinoa + zucchine", dettaglio:"200g gamberi saltati · 80g quinoa cotta · zucchine grigliate · olio EVO e limone", prot:"42g", carb:"48g", grassi:"10g", kcal:"450" },
        { ora:"22:00 · Sera", icona:"💊", piatto:"Integratori sera", dettaglio:"Magnesio 300mg · Zinco 20mg", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
      ],
      totProt:"120g", totCarb:"101g", totKcal:"1300"
    },
    {
      giorno:"MERCOLEDÌ", tag:"🚶 Riposo attivo", tagCol:colors.blue,
      note:"Secondo giorno di recupero — pasto proteico vario",
      pasti:[
        { ora:"7:30 · Prima colazione", icona:"💊", piatto:"Integratori mattina", dettaglio:"Collagene 10g in acqua tiepida · Vitamina B12", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"7:45 · Colazione", icona:"🥚", piatto:"Uova alla coque + ricotta + frutta", dettaglio:"2 uova alla coque · 100g ricotta magra con cannella · frutto di stagione · caffè", prot:"28g", carb:"22g", grassi:"14g", kcal:"330" },
        { ora:"12:30 · Pranzo", icona:"🐟", piatto:"Tonno + pasta integrale + pomodoro", dettaglio:"150g tonno al naturale · 80g pasta integrale · sugo di pomodoro fresco · basilico", prot:"46g", carb:"70g", grassi:"8g", kcal:"540" },
        { ora:"12:30 · Integratori", icona:"💊", piatto:"Integratori pranzo", dettaglio:"Vitamina D3+K2 · Omega 3 · Vitamina C · Curcuma+Piperina", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"20:00 · Cena", icona:"🍗", piatto:"Pollo + verdure grigliate + farro", dettaglio:"200g pollo al forno con erbe · 60g farro cotto · peperoni e melanzane grigliate", prot:"45g", carb:"42g", grassi:"10g", kcal:"440" },
        { ora:"22:00 · Sera", icona:"💊", piatto:"Integratori sera", dettaglio:"Magnesio 300mg · Zinco 20mg", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
      ],
      totProt:"119g", totCarb:"134g", totKcal:"1310"
    },
    {
      giorno:"GIOVEDÌ", tag:"🏋️ Allenamento 18:45", tagCol:colors.danger,
      note:"Secondo giorno di allenamento — ricarica carboidrati come lunedì",
      pasti:[
        { ora:"7:30 · Prima colazione", icona:"💊", piatto:"Integratori mattina", dettaglio:"Collagene 10g · Vitamina B12 · Acido Folico", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"7:45 · Colazione", icona:"🍳", piatto:"Uova + formaggio magro + pane integrale", dettaglio:"3 uova strapazzate · 30g fiocchi di latte · 1 fetta pane integrale · caffè", prot:"34g", carb:"20g", grassi:"16g", kcal:"360" },
        { ora:"12:30 · Pranzo", icona:"🥩", piatto:"Bistecca + riso + insalata", dettaglio:"180g bistecca ai ferri · 100g riso basmati · insalata verde con olio EVO", prot:"50g", carb:"76g", grassi:"14g", kcal:"630" },
        { ora:"12:30 · Integratori", icona:"💊", piatto:"Integratori pranzo", dettaglio:"Vitamina D3+K2 · Omega 3 · Vitamina C", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"18:15 · Pre-allenamento", icona:"⚡", piatto:"L-Carnitina + Leucina", dettaglio:"30 minuti prima con acqua", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"Post-allenamento", icona:"💪", piatto:"Shaker proteico", dettaglio:"Whey 25-30g + Creatina 5g", prot:"28g", carb:"5g", grassi:"2g", kcal:"150" },
        { ora:"20:00 · Cena", icona:"🦃", piatto:"Tacchino + patate + fagiolini", dettaglio:"200g petto di tacchino al forno · 150g patate bollite · fagiolini con olio EVO", prot:"46g", carb:"42g", grassi:"10g", kcal:"440" },
        { ora:"22:00 · Sera", icona:"💊", piatto:"Integratori sera", dettaglio:"Magnesio 300mg · Zinco 20mg", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
      ],
      totProt:"158g", totCarb:"143g", totKcal:"1580"
    },
    {
      giorno:"VENERDÌ", tag:"🚶 Riposo attivo", tagCol:colors.blue,
      note:"Riposo — proteine moderate, pasto serale più leggero",
      pasti:[
        { ora:"7:30 · Prima colazione", icona:"💊", piatto:"Integratori mattina", dettaglio:"Collagene 10g · Vitamina B12", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"7:45 · Colazione", icona:"🥚", piatto:"Frittata erbe + yogurt greco + frutto", dettaglio:"3 uova frittata con erbe aromatiche · 150g yogurt greco 0% · 1 frutto · caffè", prot:"38g", carb:"20g", grassi:"12g", kcal:"340" },
        { ora:"12:30 · Pranzo", icona:"🐟", piatto:"Branzino + patate al forno + spinaci", dettaglio:"200g branzino al forno · 120g patate al forno · spinaci saltati", prot:"42g", carb:"38g", grassi:"12g", kcal:"440" },
        { ora:"12:30 · Integratori", icona:"💊", piatto:"Integratori pranzo", dettaglio:"Vitamina D3+K2 · Omega 3 · Vitamina C", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"20:00 · Cena", icona:"🥗", piatto:"Insalata proteica + uova sode + cereali", dettaglio:"2 uova sode · 100g pollo freddo · insalata mista · 40g crostini integrali · olio EVO", prot:"38g", carb:"28g", grassi:"16g", kcal:"410" },
        { ora:"22:00 · Sera", icona:"💊", piatto:"Integratori sera", dettaglio:"Magnesio 300mg · Zinco 20mg", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
      ],
      totProt:"118g", totCarb:"86g", totKcal:"1190"
    },
    {
      giorno:"SABATO", tag:"🏋️ Allenamento 17:00", tagCol:colors.danger,
      note:"Allenamento spalle+core — ricarica moderata",
      pasti:[
        { ora:"7:30 · Prima colazione", icona:"💊", piatto:"Integratori mattina", dettaglio:"Collagene 10g · Vitamina B12 · Acido Folico", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"7:45 · Colazione", icona:"🍳", piatto:"Uova in camicia + avocado + salmone", dettaglio:"3 uova in camicia · ½ avocado · 50g salmone affumicato · caffè", prot:"36g", carb:"8g", grassi:"24g", kcal:"400" },
        { ora:"12:30 · Pranzo", icona:"🍗", piatto:"Pollo + orzo + verdure miste", dettaglio:"200g pollo arrosto · 80g orzo cotto · peperoni e zucchine grigliate", prot:"52g", carb:"62g", grassi:"12g", kcal:"570" },
        { ora:"12:30 · Integratori", icona:"💊", piatto:"Integratori pranzo", dettaglio:"Vitamina D3+K2 · Omega 3 · Vitamina C · CoQ10", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"16:30 · Pre-allenamento", icona:"⚡", piatto:"L-Carnitina + Leucina", dettaglio:"30 minuti prima con acqua", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"Post-allenamento", icona:"💪", piatto:"Shaker proteico", dettaglio:"Whey 25g + Creatina 5g", prot:"27g", carb:"5g", grassi:"2g", kcal:"144" },
        { ora:"20:00 · Cena", icona:"🥩", piatto:"Carne rossa + riso venere + asparagi", dettaglio:"180g manzo ai ferri · 80g riso venere · asparagi con olio EVO e limone", prot:"46g", carb:"55g", grassi:"14g", kcal:"530" },
        { ora:"22:00 · Sera", icona:"💊", piatto:"Integratori sera", dettaglio:"Magnesio 300mg · Zinco 20mg", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
      ],
      totProt:"161g", totCarb:"130g", totKcal:"1644"
    },
    {
      giorno:"DOMENICA", tag:"🛌 Riposo completo", tagCol:colors.muted,
      note:"Riposo totale — pasti liberi ma bilanciati, proteine alte",
      pasti:[
        { ora:"7:30 · Prima colazione", icona:"💊", piatto:"Integratori mattina", dettaglio:"Collagene 10g · Vitamina B12", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"7:45 · Colazione", icona:"🍳", piatto:"Uova + bresaola + frutto", dettaglio:"3 uova in qualsiasi modo · 60g bresaola · 1 frutto di stagione · caffè", prot:"36g", carb:"18g", grassi:"14g", kcal:"346" },
        { ora:"12:30 · Pranzo libero", icona:"🍽️", piatto:"Pasto libero bilanciato", dettaglio:"Pasto a piacere — mantieni almeno 40g proteine e limita i fritti", prot:"40g+", carb:"—", grassi:"—", kcal:"~600" },
        { ora:"12:30 · Integratori", icona:"💊", piatto:"Integratori pranzo", dettaglio:"Vitamina D3+K2 · Omega 3 · Vitamina C", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
        { ora:"20:00 · Cena", icona:"🐟", piatto:"Pesce bianco + verdure + cereali", dettaglio:"200g merluzzo al vapore · verdure miste · 60g farro cotto", prot:"42g", carb:"36g", grassi:"8g", kcal:"390" },
        { ora:"22:00 · Sera", icona:"💊", piatto:"Integratori sera", dettaglio:"Magnesio 300mg · Zinco 20mg", prot:"—", carb:"—", grassi:"—", kcal:"—", integratori:true },
      ],
      totProt:"118g+", totCarb:"~54g", totKcal:"~1336"
    },
  ];

  // Integratori
  const integratori = [
    { cat:"🔴 FONDAMENTALI", items:[
      { nome:"Creatina Monoidrato",   dose:"3-5g",        timing:"Post allenamento",           quando:"Con acqua o shaker proteico subito dopo la sessione", note:"Forza, massa magra, funzione cognitiva" },
      { nome:"Proteine Whey",         dose:"20-30g",       timing:"Post allenamento (30')",     quando:"Shaker subito dopo la sessione — finestra anabolica", note:"Combatte la resistenza anabolica over 50" },
      { nome:"Vitamina D3 + K2",      dose:"2000 UI + 200µg", timing:"Pranzo o cena",          quando:"Con il pasto più ricco di grassi — liposolubile",    note:"D3 e K2 sempre insieme — calcio alle ossa non alle arterie" },
      { nome:"Omega 3 (EPA/DHA)",     dose:"1-2g",         timing:"Ai pasti principali",       quando:"Colazione o pranzo con cibo",                        note:"Cuore, infiammazione, recupero articolare" },
      { nome:"Vitamina C",            dose:"500mg",        timing:"Con i pasti",               quando:"Colazione o pranzo — si assorbe meglio col cibo",    note:"Collagene, antiossidante, recupero muscolare" },
      { nome:"Magnesio",              dose:"300mg",        timing:"Sera prima di dormire",     quando:"30-60 min prima di coricarsi",                       note:"Sonno, crampi, rilassamento muscolare notturno" },
    ]},
    { cat:"🟡 IMPORTANTI", items:[
      { nome:"CoQ10 Ubichinolo",      dose:"100-200mg",    timing:"Mattina con colazione",     quando:"Con grassi per l'assorbimento",                      note:"Energia cellulare, meno DOMS. Ubichinolo assorbe 8× meglio" },
      { nome:"Zinco",                 dose:"15-25mg",      timing:"Sera lontano da calcio",    quando:"A stomaco semivuoto, 2h dopo cena — non con latticini", note:"Supporta produzione testosterone over 50" },
      { nome:"Vitamina B12",          dose:"500µg",        timing:"Mattina a colazione",       quando:"Con il primo pasto",                                  note:"Sistema nervoso, energia, metabolismo proteico" },
      { nome:"L-Carnitina + Leucina", dose:"come prodotto", timing:"Pre allenamento 30'",      quando:"30 minuti prima della sessione con acqua",            note:"Anti-sarcopenia, trasporto grassi come energia" },
      { nome:"Collagene Idrolizzato", dose:"10g",          timing:"Mattina a digiuno",         quando:"Prima di colazione con acqua tiepida",                note:"Articolazioni, tendini, cartilagini sotto stress" },
    ]},
    { cat:"🟢 OPZIONALI", items:[
      { nome:"Curcuma + Piperina",    dose:"500mg",        timing:"Con i pasti",               quando:"Pranzo o cena — piperina +2000% assorbimento",        note:"Antinfiammatorio naturale, articolazioni" },
      { nome:"Vitamina E",            dose:"200-400 UI",   timing:"Con pasti grassi",          quando:"Assieme a D3 e K2",                                   note:"Antiossidante sinergico con vitamina C" },
      { nome:"Acido Folico",          dose:"400µg",        timing:"Mattina a colazione",       quando:"Con il primo pasto",                                  note:"Salute cardiovascolare, riduce omocisteina" },
    ]},
  ];

  const schemaGiornaliero = [
    { ora:"07:00", azione:"Sveglia" },
    { ora:"07:30", azione:"Collagene 10g + acqua tiepida a digiuno" },
    { ora:"07:45", azione:"Colazione · Uova + pane integrale · Vitamina B12 + B Folico" },
    { ora:"12:30", azione:"Pranzo · D3+K2 · Omega 3 · Vitamina C" },
    { ora:"Pre-all.", azione:"L-Carnitina + Leucina 30' prima" },
    { ora:"Post-all.", azione:"Whey 25-30g + Creatina 5g" },
    { ora:"20:00", azione:"Cena · Omega 3 seconda dose · CoQ10" },
    { ora:"22:00", azione:"Magnesio + Zinco · Letto 22:30" },
  ];

  return (
    <div>
      {/* Vista selector */}
      <div style={{ display:"flex", background:colors.card, borderRadius:"10px", padding:"4px", marginBottom:"14px", border:`1px solid ${colors.border}`, gap:"4px" }}>
        {[{id:"settimana",l:"📅 Settimana"},{id:"integratori",l:"💊 Integratori"},{id:"schema",l:"🕐 Schema"}].map(v=>(
          <button key={v.id} onClick={()=>setVistaAttiva(v.id)} style={{ flex:1, padding:"7px 4px", borderRadius:"8px", border:"none", cursor:"pointer", fontWeight:"700", fontSize:"11px", background:vistaAttiva===v.id?col:"transparent", color:vistaAttiva===v.id?colors.bg:colors.muted }}>
            {v.l}
          </button>
        ))}
      </div>

      {/* Disclaimer */}
      <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${colors.orange}`, background:`${colors.orange}10` }}>
        <div style={{ fontSize:"10px", color:colors.orange, fontWeight:"700", marginBottom:"2px" }}>⚠️ DISCLAIMER MEDICO</div>
        <div style={{ fontSize:"10px", color:colors.muted, lineHeight:"1.4" }}>Linee guida generali a supporto dell'allenamento. Consulta sempre il medico prima di assumere integratori.</div>
      </div>

      {/* Fabbisogno proteico */}
      {peso > 0 && (
        <div style={{ ...card, marginBottom:"14px", borderTop:`3px solid ${col}` }}>
          <div style={{ fontSize:"12px", fontWeight:"800", marginBottom:"8px" }}>🥩 Fabbisogno Proteico · {peso}kg</div>
          <div style={{ display:"flex", gap:"8px" }}>
            <div style={{ flex:1, background:`${col}15`, borderRadius:"8px", padding:"10px", textAlign:"center" }}>
              <div style={{ fontSize:"9px", color:colors.muted }}>Minimo</div>
              <div style={{ fontSize:"20px", fontWeight:"800", color:col }}>{protMin}g</div>
            </div>
            <div style={{ flex:1, background:`${col}25`, borderRadius:"8px", padding:"10px", textAlign:"center" }}>
              <div style={{ fontSize:"9px", color:colors.muted }}>Ottimale</div>
              <div style={{ fontSize:"20px", fontWeight:"800", color:col }}>{protMax}g</div>
            </div>
            <div style={{ flex:1, background:colors.surface, borderRadius:"8px", padding:"10px", textAlign:"center" }}>
              <div style={{ fontSize:"9px", color:colors.muted }}>Età</div>
              <div style={{ fontSize:"20px", fontWeight:"800" }}>{eta}a</div>
              <div style={{ fontSize:"9px", color:colors.orange }}>+20% over 50</div>
            </div>
          </div>
        </div>
      )}

      {/* VISTA SETTIMANA */}
      {vistaAttiva==="settimana" && settimana.map((g,gi)=>(
        <div key={gi} style={{ ...card, marginBottom:"12px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
            <div style={{ fontSize:"14px", fontWeight:"800" }}>{g.giorno}</div>
            <div style={{ background:`${g.tagCol}20`, color:g.tagCol, borderRadius:"8px", padding:"3px 8px", fontSize:"10px", fontWeight:"700" }}>{g.tag}</div>
          </div>
          <div style={{ fontSize:"10px", color:colors.muted, marginBottom:"10px", fontStyle:"italic" }}>{g.note}</div>
          {g.pasti.map((p,pi)=>(
            <div key={pi} style={{ marginBottom:"8px", paddingBottom:"8px", borderBottom:pi<g.pasti.length-1?`1px solid ${colors.border}`:"none" }}>
              {p.integratori ? (
                <div style={{ background:`${colors.blue}10`, borderRadius:"8px", padding:"8px", borderLeft:`2px solid ${colors.blue}` }}>
                  <div style={{ fontSize:"10px", fontWeight:"700", color:colors.blue, marginBottom:"2px" }}>💊 {p.ora}</div>
                  <div style={{ fontSize:"11px", color:colors.muted }}>{p.dettaglio}</div>
                </div>
              ) : (
                <div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"3px" }}>
                    <div style={{ fontSize:"11px", fontWeight:"700", color:col }}>{p.icona} {p.ora}</div>
                    {p.kcal !== "—" && <div style={{ fontSize:"10px", color:colors.muted }}>{p.kcal} kcal</div>}
                  </div>
                  <div style={{ fontSize:"13px", fontWeight:"700", marginBottom:"3px" }}>{p.piatto}</div>
                  <div style={{ fontSize:"11px", color:colors.muted, marginBottom:"4px" }}>{p.dettaglio}</div>
                  {p.prot !== "—" && (
                    <div style={{ display:"flex", gap:"6px" }}>
                      <div style={{ background:`${colors.danger}15`, borderRadius:"6px", padding:"2px 6px", fontSize:"10px", color:colors.danger, fontWeight:"700" }}>P {p.prot}</div>
                      <div style={{ background:`${colors.orange}15`, borderRadius:"6px", padding:"2px 6px", fontSize:"10px", color:colors.orange, fontWeight:"700" }}>C {p.carb}</div>
                      <div style={{ background:`${colors.blue}15`, borderRadius:"6px", padding:"2px 6px", fontSize:"10px", color:colors.blue, fontWeight:"700" }}>G {p.grassi}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
          <div style={{ display:"flex", gap:"6px", marginTop:"4px", paddingTop:"8px", borderTop:`1px solid ${colors.border}` }}>
            <div style={{ flex:1, background:`${colors.danger}15`, borderRadius:"6px", padding:"4px", textAlign:"center", fontSize:"10px", color:colors.danger, fontWeight:"700" }}>Prot {g.totProt}</div>
            <div style={{ flex:1, background:`${colors.orange}15`, borderRadius:"6px", padding:"4px", textAlign:"center", fontSize:"10px", color:colors.orange, fontWeight:"700" }}>Carb {g.totCarb}</div>
            <div style={{ flex:1, background:`${col}15`, borderRadius:"6px", padding:"4px", textAlign:"center", fontSize:"10px", color:col, fontWeight:"700" }}>Kcal {g.totKcal}</div>
          </div>
        </div>
      ))}

      {/* VISTA INTEGRATORI */}
      {vistaAttiva==="integratori" && integratori.map((cat,ci)=>(
        <div key={ci} style={{ marginBottom:"14px" }}>
          <div style={{ fontSize:"11px", fontWeight:"800", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px" }}>{cat.cat}</div>
          {cat.items.map((item,ii)=>{
            const bc = ci===0?colors.danger:ci===1?colors.orange:colors.success;
            return (
              <div key={ii} style={{ ...card, marginBottom:"8px", borderLeft:`3px solid ${bc}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"5px" }}>
                  <div style={{ fontSize:"13px", fontWeight:"800" }}>{item.nome}</div>
                  <div style={{ background:`${bc}20`, borderRadius:"6px", padding:"2px 8px", fontSize:"10px", fontWeight:"700", color:bc, flexShrink:0, marginLeft:"6px" }}>{item.dose}</div>
                </div>
                <div style={{ fontSize:"11px", color:col, fontWeight:"700", marginBottom:"3px" }}>⏰ {item.timing}</div>
                <div style={{ fontSize:"11px", color:colors.muted, marginBottom:"3px" }}>📍 {item.quando}</div>
                <div style={{ fontSize:"10px", color:colors.muted, fontStyle:"italic" }}>{item.note}</div>
              </div>
            );
          })}
        </div>
      ))}

      {/* VISTA SCHEMA GIORNALIERO */}
      {vistaAttiva==="schema" && (
        <div style={{ ...card }}>
          <div style={{ fontSize:"13px", fontWeight:"800", marginBottom:"12px" }}>🕐 Giornata Tipo · Luigi Martinelli</div>
          {schemaGiornaliero.map((s,i)=>(
            <div key={i} style={{ display:"flex", gap:"12px", marginBottom:"12px", paddingBottom:"12px", borderBottom:i<schemaGiornaliero.length-1?`1px solid ${colors.border}`:"none" }}>
              <div style={{ minWidth:"55px", fontSize:"11px", fontWeight:"800", color:col }}>{s.ora}</div>
              <div style={{ width:"1px", background:colors.border, flexShrink:0 }}/>
              <div style={{ fontSize:"12px", color:colors.text }}>{s.azione}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MedicoTab({ client, onUpdateClient }) {

  // Fabbisogno proteico
  const protMin = peso > 0 ? Math.round(peso * 1.4) : null;
  const protMax = peso > 0 ? Math.round(peso * 1.8) : null;

  // Integratori base con timing
  const integratori = [
    // FONDAMENTALI
    { cat:"🔴 FONDAMENTALI", items:[
      { nome:"Creatina Monoidrato",   dose:"3-5g",        timing:"Post allenamento",              quando:"Con acqua o shaker proteico subito dopo la sessione",   note:"Migliora forza, massa magra e funzione cognitiva" },
      { nome:"Proteine Whey",         dose:"20-30g",       timing:"Post allenamento (entro 30')",  quando:"Shaker subito dopo la sessione — finestra anabolica",   note:"Combatte la resistenza anabolica over 50" },
      { nome:"Vitamina D3 + K2",      dose:"2000 UI + 200µg", timing:"Pranzo o cena",             quando:"Con il pasto più ricco di grassi — liposolubile",       note:"D3 e K2 sempre insieme — calcio alle ossa non alle arterie" },
      { nome:"Omega 3 (EPA/DHA)",     dose:"1-2g",         timing:"Ai pasti principali",          quando:"Colazione o pranzo con cibo — riduce irritazione gastrica", note:"Cuore, infiammazione, recupero articolare" },
      { nome:"Vitamina C",            dose:"500mg",        timing:"Con i pasti",                  quando:"Colazione o pranzo — si assorbe meglio col cibo",         note:"Collagene, antiossidante, recupero muscolare" },
      { nome:"Magnesio",              dose:"300mg",        timing:"Sera prima di dormire",        quando:"30-60 min prima di coricarsi — migliora il sonno",        note:"Sonno, crampi, rilassamento muscolare notturno" },
    ]},
    // IMPORTANTI
    { cat:"🟡 IMPORTANTI", items:[
      { nome:"CoQ10 (Ubichinolo)",    dose:"100-200mg",    timing:"Mattina con colazione",        quando:"Con grassi (uova, yogurt, olio) per l'assorbimento",      note:"Energia cellulare, meno DOMS post-allenamento. Ubichinolo assorbe 8× meglio dell'ubichinone" },
      { nome:"Zinco",                 dose:"15-25mg",      timing:"Sera (lontano da calcio)",     quando:"A stomaco semivuoto, 2h dopo cena — non con latticini",    note:"Supporta la produzione di testosterone over 50" },
      { nome:"Vitamina B12",          dose:"500µg",        timing:"Mattina a colazione",          quando:"Con il primo pasto — idrosolubile, non importa coi grassi", note:"Sistema nervoso, energia, metabolismo proteico" },
      { nome:"L-Carnitina + Leucina", dose:"come prodotto", timing:"Pre allenamento (30')",       quando:"30 minuti prima della sessione con acqua",                 note:"Anti-sarcopenia, trasporto grassi come energia muscolare" },
      { nome:"Collagene Idrolizzato", dose:"10g",          timing:"Mattina a digiuno",            quando:"Prima di colazione con vitamina C per sintesi ottimale",   note:"Articolazioni, tendini, cartilagini — fondamentale con i pesi" },
    ]},
    // OPZIONALI
    { cat:"🟢 OPZIONALI", items:[
      { nome:"Curcuma + Piperina",    dose:"500mg",        timing:"Con i pasti",                  quando:"Pranzo o cena — la piperina aumenta l'assorbimento del 2000%", note:"Antinfiammatorio naturale, articolazioni e recupero" },
      { nome:"Vitamina E",            dose:"200-400 UI",   timing:"Con i pasti grassi",           quando:"Assieme a D3 e K2 — sinergia antiossidante",               note:"Antiossidante sinergico con la vitamina C" },
      { nome:"Acido Folico",          dose:"400µg",        timing:"Mattina a colazione",          quando:"Con il primo pasto",                                       note:"Salute cardiovascolare, riduce omocisteina" },
    ]},
  ];

  // Schema giornata tipo
  const schema = [
    { ora:"07:00 · Sveglia",     azioni:["Collagene 10g a digiuno + Vitamina C"] },
    { ora:"07:30 · Colazione",   azioni:["Vitamina B12","Vitamina E (opz.)","Acido Folico (opz.)","Proteine whey se non ti alleni"] },
    { ora:"12:00 · Pranzo",      azioni:["Vitamina D3 + K2 (se pranzo ricco di grassi)","Omega 3","Vitamina C","Curcuma + Piperina (opz.)"] },
    { ora:"Pre-allenamento",     azioni:["L-Carnitina + Leucina 30' prima"] },
    { ora:"Post-allenamento",    azioni:["Creatina 3-5g","Proteine Whey 20-30g"] },
    { ora:"20:00 · Cena",        azioni:["Vitamina D3 + K2 (se non presa a pranzo)","Omega 3 (seconda dose)","CoQ10 se con cibo grasso"] },
    { ora:"22:00 · Sera",        azioni:["Magnesio 300mg","Zinco 15-25mg (lontano da latticini)"] },
  ];

  return (
    <div>
      {/* Disclaimer */}
      <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${colors.orange}`, background:`${colors.orange}10` }}>
        <div style={{ fontSize:"11px", color:colors.orange, fontWeight:"700", marginBottom:"4px" }}>⚠️ DISCLAIMER MEDICO</div>
        <div style={{ fontSize:"11px", color:colors.muted, lineHeight:"1.5" }}>Queste sono linee guida generali a supporto dell'allenamento. Prima di assumere integratori consulta sempre il tuo medico, specialmente in presenza di farmaci o patologie.</div>
      </div>

      {/* Fabbisogno proteico */}
      {peso > 0 && (
        <div style={{ ...card, marginBottom:"14px", borderTop:`3px solid ${col}` }}>
          <div style={{ fontSize:"13px", fontWeight:"800", marginBottom:"10px" }}>🥩 Fabbisogno Proteico Giornaliero</div>
          <div style={{ display:"flex", gap:"10px" }}>
            <div style={{ flex:1, background:`${col}15`, borderRadius:"10px", padding:"12px", textAlign:"center" }}>
              <div style={{ fontSize:"11px", color:colors.muted }}>Minimo</div>
              <div style={{ fontSize:"22px", fontWeight:"800", color:col }}>{protMin}g</div>
              <div style={{ fontSize:"10px", color:colors.muted }}>1.4g × {peso}kg</div>
            </div>
            <div style={{ flex:1, background:`${col}25`, borderRadius:"10px", padding:"12px", textAlign:"center" }}>
              <div style={{ fontSize:"11px", color:colors.muted }}>Ottimale</div>
              <div style={{ fontSize:"22px", fontWeight:"800", color:col }}>{protMax}g</div>
              <div style={{ fontSize:"10px", color:colors.muted }}>1.8g × {peso}kg</div>
            </div>
            <div style={{ flex:1, background:colors.surface, borderRadius:"10px", padding:"12px", textAlign:"center" }}>
              <div style={{ fontSize:"11px", color:colors.muted }}>Età</div>
              <div style={{ fontSize:"22px", fontWeight:"800", color:colors.text }}>{eta}a</div>
              <div style={{ fontSize:"10px", color:colors.orange }}>over 50 → +20%</div>
            </div>
          </div>
        </div>
      )}

      {/* Schema giornaliero */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"13px", fontWeight:"800", marginBottom:"12px" }}>🕐 Schema Giornaliero</div>
        {schema.map((s,i)=>(
          <div key={i} style={{ display:"flex", gap:"12px", marginBottom:"10px", paddingBottom:"10px", borderBottom:i<schema.length-1?`1px solid ${colors.border}`:"none" }}>
            <div style={{ minWidth:"110px", fontSize:"11px", fontWeight:"700", color:col, paddingTop:"2px" }}>{s.ora}</div>
            <div style={{ flex:1 }}>
              {s.azioni.map((a,j)=>(
                <div key={j} style={{ fontSize:"12px", color:colors.text, marginBottom:"2px" }}>• {a}</div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Integratori per categoria */}
      {integratori.map((cat,ci)=>(
        <div key={ci} style={{ marginBottom:"14px" }}>
          <div style={{ fontSize:"11px", fontWeight:"800", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px" }}>{cat.cat}</div>
          {cat.items.map((item,ii)=>(
            <div key={ii} style={{ ...card, marginBottom:"8px", borderLeft:`3px solid ${ci===0?colors.danger:ci===1?colors.orange:colors.success}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"6px" }}>
                <div style={{ fontSize:"13px", fontWeight:"800" }}>{item.nome}</div>
                <div style={{ background:`${ci===0?colors.danger:ci===1?colors.orange:colors.success}20`, borderRadius:"6px", padding:"2px 8px", fontSize:"11px", fontWeight:"700", color:ci===0?colors.danger:ci===1?colors.orange:colors.success, flexShrink:0, marginLeft:"8px" }}>{item.dose}</div>
              </div>
              <div style={{ fontSize:"11px", color:col, fontWeight:"700", marginBottom:"4px" }}>⏰ {item.timing}</div>
              <div style={{ fontSize:"11px", color:colors.muted, marginBottom:"4px" }}>📍 {item.quando}</div>
              <div style={{ fontSize:"11px", color:colors.muted, fontStyle:"italic" }}>{item.note}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function MedicoTab({ client, onUpdateClient }) {
  const dati = client.datiMedici || {};
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(dati);

  const salva = () => {
    onUpdateClient({ ...client, datiMedici: draft });
    setEditing(false);
  };

  const togglePatologia = (p) => {
    const curr = draft.patologie||[];
    const next = curr.includes(p) ? curr.filter(x=>x!==p) : [...curr, p];
    setDraft(d=>({...d, patologie:next}));
  };

  const toggleIntolleranza = (i) => {
    const curr = draft.intolleranze||[];
    const next = curr.includes(i) ? curr.filter(x=>x!==i) : [...curr, i];
    setDraft(d=>({...d, intolleranze:next}));
  };

  const certScadenza = dati.certScadenza ? new Date(dati.certScadenza) : null;
  const oggi = new Date();
  const giorniScadenza = certScadenza ? Math.ceil((certScadenza-oggi)/(1000*60*60*24)) : null;
  const certColor = giorniScadenza===null ? colors.muted : giorniScadenza<30 ? colors.danger : giorniScadenza<90 ? colors.orange : colors.success;
  const certLabel = giorniScadenza===null ? "Non inserito" : giorniScadenza<0 ? "⚠️ Scaduto" : giorniScadenza<30 ? `⚠️ Scade tra ${giorniScadenza}gg` : giorniScadenza<90 ? `⏳ Scade tra ${giorniScadenza}gg` : `✓ Valido — ${giorniScadenza}gg`;

  const inputStyle = { width:"100%", background:colors.surface, border:`1px solid ${colors.border}`, borderRadius:"8px", padding:"10px 12px", color:colors.text, fontSize:"13px", outline:"none", marginBottom:"10px" };

  return (
    <div>
      {/* Disclaimer */}
      <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${colors.muted}`, padding:"10px 14px" }}>
        <div style={{ fontSize:"11px", color:colors.muted, lineHeight:"1.5" }}>
          ℹ️ Dati raccolti a scopo organizzativo. Non sostituiscono consulenza medica professionale.
        </div>
      </div>

      {/* Certificato Medico */}
      <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${certColor}` }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"12px" }}>
          <div style={{ fontSize:"14px", fontWeight:"700" }}>📄 Certificato Medico</div>
          <div style={{ fontSize:"11px", fontWeight:"700", color:certColor }}>{certLabel}</div>
        </div>
        {editing ? (
          <>
            <div style={{ fontSize:"11px", color:colors.muted, marginBottom:"4px" }}>Stato</div>
            <div style={{ display:"flex", gap:"6px", marginBottom:"10px" }}>
              {["Ricevuto","In scadenza","Scaduto","Non presentato"].map(s=>(
                <button key={s} onClick={()=>setDraft(d=>({...d,certStato:s}))}
                  style={{ padding:"6px 10px", borderRadius:"8px", border:`1px solid ${draft.certStato===s?colors.accent:colors.border}`, background:draft.certStato===s?`${colors.accent}15`:"transparent", color:draft.certStato===s?colors.accent:colors.muted, fontSize:"10px", fontWeight:"700", cursor:"pointer" }}>
                  {s}
                </button>
              ))}
            </div>
            <div style={{ fontSize:"11px", color:colors.muted, marginBottom:"4px" }}>Data rilascio</div>
            <input type="date" value={draft.certRilascio||""} onChange={e=>setDraft(d=>({...d,certRilascio:e.target.value}))} style={inputStyle}/>
            <div style={{ fontSize:"11px", color:colors.muted, marginBottom:"4px" }}>Data scadenza</div>
            <input type="date" value={draft.certScadenza||""} onChange={e=>setDraft(d=>({...d,certScadenza:e.target.value}))} style={inputStyle}/>
            <div style={{ fontSize:"11px", color:colors.muted, marginBottom:"4px" }}>Note (tipo, medico)</div>
            <input placeholder="Es. Certificato agonistico, Dr. Rossi..." value={draft.certNote||""} onChange={e=>setDraft(d=>({...d,certNote:e.target.value}))} style={inputStyle}/>
          </>
        ) : (
          <div style={{ fontSize:"13px", color:colors.muted }}>
            {dati.certStato && <div style={{ marginBottom:"4px" }}>Stato: <strong style={{ color:colors.text }}>{dati.certStato}</strong></div>}
            {dati.certRilascio && <div style={{ marginBottom:"4px" }}>Rilascio: <strong style={{ color:colors.text }}>{dati.certRilascio}</strong></div>}
            {dati.certScadenza && <div style={{ marginBottom:"4px" }}>Scadenza: <strong style={{ color:certColor }}>{dati.certScadenza}</strong></div>}
            {dati.certNote && <div style={{ marginBottom:"4px" }}>Note: <strong style={{ color:colors.text }}>{dati.certNote}</strong></div>}
            {!dati.certStato && <div style={{ color:colors.muted, fontStyle:"italic" }}>Nessun dato inserito</div>}
          </div>
        )}
      </div>

      {/* Patologie */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"12px" }}>🩺 Patologie</div>
        {editing ? (
          <>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"6px", marginBottom:"10px" }}>
              {PATOLOGIE_COMUNI.map(p=>{
                const sel = (draft.patologie||[]).includes(p);
                return (
                  <button key={p} onClick={()=>togglePatologia(p)}
                    style={{ padding:"6px 10px", borderRadius:"20px", border:`1px solid ${sel?colors.danger:colors.border}`, background:sel?`${colors.danger}15`:"transparent", color:sel?colors.danger:colors.muted, fontSize:"11px", fontWeight:sel?"700":"400", cursor:"pointer" }}>
                    {sel?"✓ ":""}{p}
                  </button>
                );
              })}
            </div>
            <input placeholder="Altre patologie..." value={draft.patologieAlt||""} onChange={e=>setDraft(d=>({...d,patologieAlt:e.target.value}))} style={inputStyle}/>
          </>
        ) : (
          <div>
            {(dati.patologie||[]).length===0 && !dati.patologieAlt ? (
              <div style={{ fontSize:"13px", color:colors.muted, fontStyle:"italic" }}>Nessuna patologia segnalata</div>
            ) : (
              <>
                <div style={{ display:"flex", flexWrap:"wrap", gap:"6px", marginBottom:dati.patologieAlt?"8px":"0" }}>
                  {(dati.patologie||[]).map(p=>(
                    <span key={p} style={{ padding:"4px 10px", borderRadius:"20px", background:`${colors.danger}15`, color:colors.danger, fontSize:"11px", fontWeight:"700" }}>{p}</span>
                  ))}
                </div>
                {dati.patologieAlt && <div style={{ fontSize:"13px", color:colors.text }}>{dati.patologieAlt}</div>}
              </>
            )}
          </div>
        )}
      </div>

      {/* Farmaci */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"12px" }}>💊 Farmaci in corso</div>
        {editing ? (
          <input placeholder="Es. Metformina, Levotiroxina, Ramipril..." value={draft.farmaci||""} onChange={e=>setDraft(d=>({...d,farmaci:e.target.value}))} style={inputStyle}/>
        ) : (
          <div style={{ fontSize:"13px", color:dati.farmaci?colors.text:colors.muted, fontStyle:dati.farmaci?"normal":"italic" }}>
            {dati.farmaci||"Nessun farmaco segnalato"}
          </div>
        )}
      </div>

      {/* Intolleranze */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"12px" }}>🚫 Intolleranze / Allergie</div>
        {editing ? (
          <>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"6px", marginBottom:"10px" }}>
              {INTOLLERANZE_COMUNI.map(i=>{
                const sel = (draft.intolleranze||[]).includes(i);
                return (
                  <button key={i} onClick={()=>toggleIntolleranza(i)}
                    style={{ padding:"6px 10px", borderRadius:"20px", border:`1px solid ${sel?colors.orange:colors.border}`, background:sel?`${colors.orange}15`:"transparent", color:sel?colors.orange:colors.muted, fontSize:"11px", fontWeight:sel?"700":"400", cursor:"pointer" }}>
                    {sel?"✓ ":""}{i}
                  </button>
                );
              })}
            </div>
            <input placeholder="Altre intolleranze..." value={draft.intolleranzeAlt||""} onChange={e=>setDraft(d=>({...d,intolleranzeAlt:e.target.value}))} style={inputStyle}/>
          </>
        ) : (
          <div>
            {(dati.intolleranze||[]).length===0 && !dati.intolleranzeAlt ? (
              <div style={{ fontSize:"13px", color:colors.muted, fontStyle:"italic" }}>Nessuna intolleranza segnalata</div>
            ) : (
              <>
                <div style={{ display:"flex", flexWrap:"wrap", gap:"6px", marginBottom:dati.intolleranzeAlt?"8px":"0" }}>
                  {(dati.intolleranze||[]).map(i=>(
                    <span key={i} style={{ padding:"4px 10px", borderRadius:"20px", background:`${colors.orange}15`, color:colors.orange, fontSize:"11px", fontWeight:"700" }}>{i}</span>
                  ))}
                </div>
                {dati.intolleranzeAlt && <div style={{ fontSize:"13px", color:colors.text }}>{dati.intolleranzeAlt}</div>}
              </>
            )}
          </div>
        )}
      </div>

      {/* Note mediche PT */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"12px" }}>📝 Note mediche PT</div>
        {editing ? (
          <textarea placeholder="Osservazioni personali, limitazioni, precauzioni..." value={draft.noteMediche||""} onChange={e=>setDraft(d=>({...d,noteMediche:e.target.value}))}
            style={{ ...inputStyle, minHeight:"80px", resize:"vertical", fontFamily:"inherit" }}/>
        ) : (
          <div style={{ fontSize:"13px", color:dati.noteMediche?colors.text:colors.muted, fontStyle:dati.noteMediche?"normal":"italic", lineHeight:"1.6" }}>
            {dati.noteMediche||"Nessuna nota"}
          </div>
        )}
      </div>

      {/* Bottoni */}
      {editing ? (
        <div style={{ display:"flex", gap:"10px", paddingBottom:"20px" }}>
          <button onClick={()=>{ setDraft(dati); setEditing(false); }} style={{ ...btnStyle("ghost"), flex:1 }}>Annulla</button>
          <button onClick={salva} style={{ ...btnStyle("primary"), flex:2 }}>Salva ✓</button>
        </div>
      ) : (
        <button onClick={()=>{ setDraft(dati); setEditing(true); }} style={{ ...btnStyle("primary"), width:"100%", marginBottom:"20px" }}>✏️ Modifica dati medici</button>
      )}
    </div>
  );
}

// ─── SCHEDA FORZA PROGRESSIVA ─────────────────────────────────────────────────
function SchedaForza({ program }) {
  const [settimana, setSettimana] = useState(0);
  const settimane = program.settimane || [];
  const totSett = settimane.length;
  const sett = settimane[settimana];
  const col = program.color || colors.accent;
  const [schedaIdx, setSchedaIdx] = useState(0);

  if (!sett) return (
    <div style={{ ...card, textAlign:"center", padding:"32px" }}>
      <div style={{ fontSize:"32px", marginBottom:"8px" }}>🏋️</div>
      <div style={{ fontWeight:"700" }}>Nessun programma forza</div>
    </div>
  );

  const fase = program.fasi?.find(f=>f.settimane.includes(settimana+1));
  const faseColors = { "BASE":colors.blue, "COSTRUZIONE":colors.orange, "SCARICO":colors.muted, "PICCO":colors.danger, "TEST ELITE":colors.accent };
  const faseColor = faseColors[sett.fase] || col;
  const giorni = sett.giorni || [];
  const giorno = giorni[schedaIdx];

  return (
    <div>
      {/* Header programma */}
      <div style={{ ...card, marginBottom:"14px", borderTop:`3px solid ${col}` }}>
        <div style={{ fontSize:"16px", fontWeight:"800", marginBottom:"4px" }}>{program.name}</div>
        <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"10px" }}>12 settimane · Massa + Forza · Metodo Performance</div>
        {/* Fasi */}
        <div style={{ display:"flex", gap:"4px", flexWrap:"wrap" }}>
          {program.fasi?.map((f,i)=>(
            <div key={i} style={{ fontSize:"9px", fontWeight:"700", padding:"3px 8px", borderRadius:"20px", background:`${faseColors[f.nome]}20`, color:faseColors[f.nome] }}>
              {f.nome}
            </div>
          ))}
        </div>
      </div>

      {/* Navigatore settimane */}
      <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"14px" }}>
        <button onClick={()=>{ if(settimana>0) setSettimana(s=>s-1); }}
          style={{ width:"36px", height:"36px", borderRadius:"10px", border:`1px solid ${colors.border}`, background:colors.surface, color:settimana>0?colors.text:colors.border, fontSize:"16px", cursor:settimana>0?"pointer":"default" }}>‹</button>
        <div style={{ flex:1, textAlign:"center" }}>
          <div style={{ fontSize:"14px", fontWeight:"800" }}>Settimana {settimana+1} di {totSett}</div>
          <div style={{ fontSize:"11px", fontWeight:"700", color:faseColor, marginTop:"2px" }}>
            {sett.fase}
          </div>
        </div>
        <button onClick={()=>{ if(settimana<totSett-1) setSettimana(s=>s+1); }}
          style={{ width:"36px", height:"36px", borderRadius:"10px", border:`1px solid ${colors.border}`, background:colors.surface, color:settimana<totSett-1?colors.text:colors.border, fontSize:"16px", cursor:settimana<totSett-1?"pointer":"default" }}>›</button>
      </div>

      {/* Barra progressione */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
          <div style={{ fontSize:"11px", color:colors.muted }}>Progressione</div>
          <div style={{ fontSize:"11px", fontWeight:"700", color:faseColor }}>{Math.round((settimana+1)/totSett*100)}%</div>
        </div>
        <div style={{ height:"6px", background:colors.border, borderRadius:"3px", overflow:"hidden" }}>
          <div style={{ height:"100%", width:`${((settimana+1)/totSett)*100}%`, background:faseColor, borderRadius:"3px", transition:"width 0.4s" }}/>
        </div>
        {fase && <div style={{ fontSize:"10px", color:colors.muted, marginTop:"6px" }}>{fase.desc}</div>}
      </div>

      {/* Selettore scheda A/B */}
      {giorni.length > 1 && (
        <div style={{ display:"flex", background:colors.card, borderRadius:"10px", padding:"4px", marginBottom:"14px", border:`1px solid ${colors.border}`, gap:"4px" }}>
          {giorni.map((g,i)=>(
            <button key={i} onClick={()=>setSchedaIdx(i)} style={{ flex:1, padding:"8px", borderRadius:"8px", border:"none", cursor:"pointer", fontWeight:"700", fontSize:"12px", background:schedaIdx===i?col:"transparent", color:schedaIdx===i?colors.bg:colors.muted }}>
              {g.giorno.includes("SCHEDA A") ? "🔵 SCHEDA A" : g.giorno.includes("SCHEDA B") ? "🟠 SCHEDA B" : g.giorno.includes("SCHEDA C") ? "🟣 SCHEDA C" : g.giorno}
            </button>
          ))}
        </div>
      )}

      {/* Esercizi della scheda */}
      {giorno && (
        <div>
          <div style={{ fontSize:"12px", fontWeight:"700", color:colors.muted, marginBottom:"10px", textTransform:"uppercase", letterSpacing:"1px" }}>
            {giorno.giorno}
          </div>
          {giorno.esercizi.map((ex,i)=>{
            const isNote = ex.note && ex.note.startsWith("🔵") || ex.note?.startsWith("🔴") || ex.note?.startsWith("🏆");
            const exColor = ex.note?.startsWith("🏆") ? colors.accent : ex.note?.startsWith("🔴") ? colors.danger : ex.note?.startsWith("🔵") ? colors.blue : col;
            return (
              <div key={i} style={{ ...card, marginBottom:"8px", borderLeft:`3px solid ${exColor}`, padding:"12px 14px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"6px" }}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:"14px", fontWeight:"800" }}>{ex.nome}</div>
                    {ex.note && <div style={{ fontSize:"10px", color:colors.muted, marginTop:"2px", lineHeight:"1.4" }}>{ex.note}</div>}
                  </div>
                </div>
                {/* Avvicinamento */}
                {ex.avvic && ex.avvic.length > 0 && (
                  <div style={{ marginBottom:"8px", paddingBottom:"8px", borderBottom:`1px solid ${colors.border}` }}>
                    <div style={{ fontSize:"9px", color:colors.muted, fontWeight:"700", textTransform:"uppercase", letterSpacing:"1px", marginBottom:"6px" }}>Avvicinamento</div>
                    <div style={{ display:"flex", gap:"6px", flexWrap:"wrap" }}>
                      {ex.avvic.map((a,ai)=>(
                        <div key={ai} style={{ background:colors.surface, borderRadius:"6px", padding:"4px 8px", textAlign:"center", border:`1px solid ${colors.border}` }}>
                          <div style={{ fontSize:"11px", fontWeight:"700", color:colors.muted }}>{a.kg}</div>
                          <div style={{ fontSize:"10px", color:colors.muted }}>{a.rips} rip</div>
                          <div style={{ fontSize:"9px", color:colors.muted }}>{a.note}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", marginTop:"4px" }}>
                  <div style={{ background:`${exColor}15`, borderRadius:"8px", padding:"4px 10px", textAlign:"center" }}>
                    <div style={{ fontSize:"9px", color:colors.muted, textTransform:"uppercase" }}>Serie</div>
                    <div style={{ fontSize:"14px", fontWeight:"800", color:exColor }}>{ex.serie}</div>
                  </div>
                  <div style={{ background:`${exColor}15`, borderRadius:"8px", padding:"4px 10px", textAlign:"center" }}>
                    <div style={{ fontSize:"9px", color:colors.muted, textTransform:"uppercase" }}>Rip.</div>
                    <div style={{ fontSize:"14px", fontWeight:"800", color:colors.text }}>{ex.rip}</div>
                  </div>
                  <div style={{ background:`${exColor}15`, borderRadius:"8px", padding:"4px 10px", textAlign:"center" }}>
                    <div style={{ fontSize:"9px", color:colors.muted, textTransform:"uppercase" }}>Carico</div>
                    <div style={{ fontSize:"14px", fontWeight:"800", color:exColor }}>{ex.kg}</div>
                  </div>
                  <div style={{ background:colors.surface, borderRadius:"8px", padding:"4px 10px", textAlign:"center" }}>
                    <div style={{ fontSize:"9px", color:colors.muted, textTransform:"uppercase" }}>Rec.</div>
                    <div style={{ fontSize:"12px", fontWeight:"700", color:colors.muted }}>{ex.rec}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SchedaCardio({ program, onUpdateProgram }) {
  const [settimana, setSettimana] = useState(0);
  const settimane = program.settimane || [];
  const totSett = settimane.length;
  const sett = settimane[settimana];
  const col = program.color || colors.accent;

  if (!sett) return (
    <div style={{ ...card, textAlign:"center", padding:"32px" }}>
      <div style={{ fontSize:"32px", marginBottom:"8px" }}>🏃</div>
      <div style={{ fontWeight:"700" }}>Nessun programma cardio</div>
    </div>
  );

  return (
    <div>
      {/* Header programma */}
      <div style={{ ...card, marginBottom:"14px", borderTop:`3px solid ${col}` }}>
        <div style={{ fontSize:"16px", fontWeight:"800", marginBottom:"4px" }}>{program.name}</div>
        <div style={{ fontSize:"12px", color:colors.muted }}>
          {program.fisso ? "Programma fisso · si ripete ogni settimana" : `${totSett} settimane · ${program.obiettivo||"Benessere"}`}
        </div>
        {program.gara && (
          <div style={{ marginTop:"10px", background:`${col}15`, borderRadius:"8px", padding:"8px 12px", display:"flex", justifyContent:"space-between" }}>
            <div style={{ fontSize:"12px", fontWeight:"700" }}>🎯 {program.gara.nome}</div>
            <div style={{ fontSize:"12px", color:col, fontWeight:"800" }}>{program.gara.distanza}</div>
          </div>
        )}
      </div>

      {/* Navigatore settimane — solo se programma progressivo */}
      {!program.fisso && (
        <>
          <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"16px" }}>
            <button onClick={()=>setSettimana(s=>Math.max(0,s-1))} style={{ ...btnStyle("ghost"), padding:"8px 14px", opacity:settimana===0?0.3:1 }}>‹</button>
            <div style={{ flex:1, textAlign:"center" }}>
              <div style={{ fontSize:"13px", color:colors.muted }}>Settimana</div>
              <div style={{ fontSize:"22px", fontWeight:"800", color:col }}>{settimana+1} <span style={{ fontSize:"13px", color:colors.muted }}>/ {totSett}</span></div>
              {sett.fase && <div style={{ fontSize:"11px", color:col, fontWeight:"700", textTransform:"uppercase", letterSpacing:"1px" }}>{sett.fase}</div>}
            </div>
            <button onClick={()=>setSettimana(s=>Math.min(totSett-1,s+1))} style={{ ...btnStyle("ghost"), padding:"8px 14px", opacity:settimana===totSett-1?0.3:1 }}>›</button>
          </div>
          <div style={{ height:"4px", background:colors.border, borderRadius:"2px", marginBottom:"16px", overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${((settimana+1)/totSett)*100}%`, background:col, borderRadius:"2px", transition:"width 0.3s" }}/>
          </div>
        </>
      )}

      {/* Volume settimana */}
      {sett.km_totali && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"8px", marginBottom:"14px" }}>
          {[
            { label:"Km totali", value:`${sett.km_totali}km`, color:col },
            { label:"Uscite",    value:sett.sessioni?.length||0,   color:colors.text },
            { label:"Obiettivo", value:sett.obiettivo_settimana||"—", color:colors.muted },
          ].map((s,i)=>(
            <div key={i} style={{ ...card, textAlign:"center", padding:"10px 4px" }}>
              <div style={{ fontSize:"9px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>{s.label}</div>
              <div style={{ fontSize:"16px", fontWeight:"800", color:s.color, marginTop:"4px" }}>{s.value}</div>
            </div>
          ))}
        </div>
      )}

      {/* Sessioni della settimana */}
      <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
        {(sett.sessioni||[]).map((sess, si)=>{
          const tipo = TIPI_CORSA[sess.tipo] || TIPI_CORSA["benessere"];
          return (
            <div key={si} style={{ ...card, borderLeft:`3px solid ${tipo.color}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"8px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                  <span style={{ fontSize:"16px" }}>{tipo.emoji}</span>
                  <div>
                    <div style={{ fontSize:"14px", fontWeight:"800" }}>{sess.giorno}</div>
                    <div style={{ fontSize:"11px", color:tipo.color, fontWeight:"700" }}>{tipo.label}</div>
                  </div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:"20px", fontWeight:"800", color:tipo.color }}>{sess.distanza}</div>
                  <div style={{ fontSize:"11px", color:colors.muted }}>{sess.ritmo}</div>
                </div>
              </div>
              {sess.note && <div style={{ fontSize:"12px", color:colors.muted, background:colors.surface, borderRadius:"8px", padding:"8px 10px" }}>{sess.note}</div>}
              {sess.struttura && (
                <div style={{ marginTop:"8px", fontSize:"12px", color:colors.text, background:`${tipo.color}10`, borderRadius:"8px", padding:"8px 10px", fontWeight:"600" }}>
                  📋 {sess.struttura}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ClientDetail({ client, onBack, isMobile, sessions, setSessions, onUpdateClient, programs, onUpdateProgram, onAddProgram, setClients, appointments }) {
  const [tab, setTab] = useState("scheda");
  const [editInfo, setEditInfo] = useState(false);
  const [draft, setDraft] = useState({});
  const [editingEx, setEditingEx] = useState(null);
  const [exDraft, setExDraft] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const moveEx = (i, dir) => {
    const w = [...program.workout];
    const target = i + dir;
    if (target < 0 || target >= w.length) return;
    [w[i], w[target]] = [w[target], w[i]];
    onUpdateProgram({...program, workout:w});
  };
  const clientPrograms = programs.filter(p=>p.clientId===client.id || p.client===client.name);
  const [selectedProgramId, setSelectedProgramId] = useState(null);
  const program = selectedProgramId
    ? clientPrograms.find(p=>p.id===selectedProgramId) || clientPrograms[0]
    : clientPrograms[0];
  const col = client.progress>75?colors.success:client.progress>40?colors.accent:colors.danger;
  const pendingCount = sessions.filter(s=>s.clientId===client.id&&!s.pagato).length;

  // ── CONTATORE SESSIONI AUTOMATICO ──────────────────────────────────────────
  const sessionsCount = appointments
    ? appointments.filter(a=>a.clientId===client.id && a.stato==="completata").length
    : client.sessions || 0;

  // ── ALERT ASSENZE CONSECUTIVE ──────────────────────────────────────────────
  const clientAppts = appointments
    ? [...appointments.filter(a=>a.clientId===client.id)].sort((a,b)=>b.date.localeCompare(a.date))
    : [];
  let assenzePila = 0;
  for(const a of clientAppts){
    if(a.stato==="annullata") assenzePila++;
    else break;
  }
  const alertAssenze = assenzePila >= 3;

  const startEdit = () => { setDraft({ name:client.name, birthDate:client.birthDate||"", weight:client.weight, height:client.height, via:client.via||"", paese:client.paese||"", phone:client.phone, email:client.email, notes:client.notes||"" }); setEditInfo(true); };
  const saveEdit = () => { onUpdateClient({...client, ...draft}); setEditInfo(false); };

  const startEditEx = (i, ex) => { setEditingEx(i); setExDraft(JSON.parse(JSON.stringify(ex))); };
  const saveEx = (i) => {
    if (!program) return;
    const newWorkout = [...program.workout];
    newWorkout[i] = exDraft;
    onUpdateProgram({...program, workout:newWorkout});
    setEditingEx(null); setExDraft(null);
  };
  const cancelEx = () => { setEditingEx(null); setExDraft(null); };
  const updateExDraft = (field, val) => setExDraft(p=>({...p,[field]:val}));
  const updateWarmupDraft = (wi, field, val) => setExDraft(p=>({...p, warmup:(p.warmup||[]).map((w,wix)=>wix===wi?{...w,[field]:val}:w)}));
  const addWarmupDraft = () => setExDraft(p=>({...p, warmup:[...(p.warmup||[]),{sets:"",kg:"",reps:"10",rest:"60s"}]}));
  const removeWarmupDraft = (wi) => setExDraft(p=>({...p, warmup:(p.warmup||[]).filter((_,wix)=>wix!==wi)}));

  const inputStyle = { width:"100%", background:colors.surface, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"10px 14px", color:colors.text, fontSize:"16px", fontWeight:"600", outline:"none" };
  const smallInput = (val, onChange, w="60px", type="kg") => {
    const vals = type==="rip"?RIP_VALS:type==="rec"?REC_VALS:KG_VALS;
    // Estrai il numero dal valore esistente (es. "80kg" → "80", "120s" → "120s")
    const cleanVal = String(val||"").replace(/kg$/i,"").trim();
    const matchedVal = vals.find(v=>v===cleanVal||v===String(val)) || vals.find(v=>v===String(parseFloat(cleanVal))) || vals[0];
    return <ScrollPicker value={matchedVal} onChange={onChange} values={vals} color={colors.accent}/>;
  };

  // Per AddEsercizioInline — salva nello stato globale
  const setProgramOverride = (updated) => {
    if (program && program.id) {
      onUpdateProgram({...updated, id: program.id});
    } else {
      onAddProgram({...updated, id: Date.now(), client: client.name, clientId: client.id});
    }
  };

  const tabs = [
    { id:"scheda",        label:"Scheda" },
    { id:"info",          label:"Info" },
    { id:"prima",         label:"🧠 Prima Sessione" },
    { id:"nutrizione",    label:"🥗 Nutrizione" },
    { id:"medico",        label:"🏥 Medico" },
    { id:"storico",       label:"Storico" },
    { id:"elite",         label:"🏆 Elite" },
    { id:"cassa",         label:`Cassa${pendingCount>0?` (${pendingCount})`:""}`, alert:pendingCount>0 },
  ];

  return (
    <div>
      <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"12px" }}>
        <button onClick={onBack} style={{ background:colors.card, border:`1px solid ${colors.border}`, borderRadius:"10px", color:colors.text, padding:"8px 12px", cursor:"pointer", fontSize:"16px", fontWeight:"700", flexShrink:0 }}>←</button>
        <div style={avatarStyle(colors.accent,46)}>{client.avatar}</div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontWeight:"800", fontSize:isMobile?"18px":"22px", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{client.name}</div>
          <div style={{ fontSize:"11px", color:colors.muted, marginTop:"2px" }}>{sessionsCount} sessioni totali</div>
        </div>
        <span style={tagStyle(getClientTag(client,sessions))}>{getClientTag(client,sessions)}</span>
      </div>

      {/* Alert assenze consecutive */}
      {alertAssenze && (
        <div style={{ background:`${colors.danger}15`, border:`1px solid ${colors.danger}40`, borderRadius:"10px", padding:"10px 14px", marginBottom:"12px", display:"flex", alignItems:"center", gap:"8px" }}>
          <span style={{ fontSize:"16px" }}>⚠️</span>
          <div>
            <div style={{ fontSize:"12px", fontWeight:"800", color:colors.danger }}>Attenzione — {assenzePila} assenze consecutive</div>
            <div style={{ fontSize:"11px", color:colors.muted }}>Contattare il cliente per verificare la situazione</div>
          </div>
        </div>
      )}

      {/* Barra progressione incasso */}
      {client.tariffa > 0 && (() => {
        const totMese = sessions.filter(s=>s.clientId===client.id && new Date(s.date).getMonth()===new Date().getMonth()).reduce((a,s)=>a+s.tariffa,0);
        const incMese = sessions.filter(s=>s.clientId===client.id && s.pagato && new Date(s.date).getMonth()===new Date().getMonth()).reduce((a,s)=>a+s.tariffa,0);
        const perc = totMese>0 ? Math.round(incMese/totMese*100) : 0;
        return totMese > 0 ? (
          <div style={{ ...card, marginBottom:"12px", padding:"10px 14px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
              <div style={{ fontSize:"11px", color:colors.muted }}>Incassato questo mese</div>
              <div style={{ fontSize:"11px", fontWeight:"800", color:perc===100?colors.success:colors.orange }}>€{incMese} / €{totMese} · {perc}%</div>
            </div>
            <div style={{ background:colors.surface, borderRadius:"4px", height:"6px", overflow:"hidden" }}>
              <div style={{ width:`${perc}%`, height:"100%", background:perc===100?colors.success:colors.orange, borderRadius:"4px", transition:"width 0.5s" }}/>
            </div>
          </div>
        ) : null;
      })()}

      {/* Tabs */}
      <div style={{ display:"flex", gap:"6px", marginBottom:"18px", background:colors.surface, borderRadius:"12px", padding:"4px", overflowX:"auto" }}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ flex:"0 0 auto", padding:"9px 14px", borderRadius:"9px", border:"none", cursor:"pointer", fontWeight:"700", fontSize:"12px", background:tab===t.id?colors.card:"transparent", color:tab===t.id?t.alert?colors.orange:colors.text:colors.muted, position:"relative", whiteSpace:"nowrap" }}>
            {t.label}
            {t.alert && <span style={{ position:"absolute", top:"6px", right:"8px", width:"6px", height:"6px", borderRadius:"50%", background:colors.orange }}/>}
          </button>
        ))}
      </div>

      {tab==="info" && (
        <div>
          <div style={{ ...card, marginBottom:"14px" }}>
            {/* Header row con tasto modifica */}
            <div style={{ display:"flex", justifyContent:"flex-end", marginBottom:"14px" }}>
              {!editInfo
                ? <button onClick={startEdit} style={{ ...btnStyle("ghost"), padding:"6px 14px", fontSize:"12px" }}>✏️ Modifica</button>
                : <div style={{ display:"flex", gap:"8px" }}>
                    <button onClick={()=>setEditInfo(false)} style={{ ...btnStyle("ghost"), padding:"6px 14px", fontSize:"12px" }}>Annulla</button>
                    <button onClick={saveEdit} style={{ ...btnStyle("primary"), padding:"6px 14px", fontSize:"12px" }}>Salva</button>
                  </div>
              }
            </div>

            {[
              { label:"Data di nascita", key:"birthDate", value:client.birthDate||"—", extra: client.birthDate ? (() => { const [d,m,y]=client.birthDate.split("/"); const age=new Date().getFullYear()-parseInt(y)-(new Date()<new Date(new Date().getFullYear(),parseInt(m)-1,parseInt(d))?1:0); return `${age} anni`; })() : null },
              { label:"Peso",            key:"weight",    value:client.weight },
              { label:"Altezza",         key:"height",    value:client.height },
              { label:"Via",             key:"via",       value:client.via||"—" },
              { label:"Paese",           key:"paese",     value:client.paese||"—" },
              { label:"Telefono",        key:"phone",     value:client.phone },
              { label:"Email",           key:"email",     value:client.email },
            ].map((row, i, arr) => (
              <div key={i} style={{ paddingTop:i===0?"0":"14px", paddingBottom:"14px", borderBottom:i<arr.length-1?`1px solid ${colors.border}`:"none" }}>
                <div style={{ fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"6px" }}>{row.label}</div>
                {editInfo
                  ? <input value={draft[row.key]||""} onChange={e=>setDraft(p=>({...p,[row.key]:e.target.value}))} style={inputStyle}/>
                  : <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
                      <div style={{ fontSize:"18px", fontWeight:"700" }}>{row.value}</div>
                      {row.extra && <div style={{ fontSize:"18px", fontWeight:"700" }}>{row.extra}</div>}
                    </div>
                }
              </div>
            ))}

            {/* Note */}
            <div style={{ paddingTop:"14px", borderTop:`1px solid ${colors.border}`, marginTop:"0" }}>
              <div style={{ fontSize:"11px", color:colors.accent, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"6px", fontWeight:"700" }}>Note Coach</div>
              {editInfo
                ? <textarea value={draft.notes||""} onChange={e=>setDraft(p=>({...p,notes:e.target.value}))} rows={3}
                    style={{ ...inputStyle, resize:"none", lineHeight:"1.6" }}/>
                : <div style={{ fontSize:"13px", color:colors.muted, lineHeight:"1.6" }}>{client.notes||"—"}</div>
              }
            </div>
          </div>
        </div>
      )}

      {tab==="scheda" && (
        <div>
          {/* Obiettivo */}
          <div style={{ ...card, marginBottom:"14px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"14px" }}>
              <div>
                <div style={{ fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"4px" }}>Obiettivo</div>
                <div style={{ fontSize:"20px", fontWeight:"800" }}>{client.goal}</div>
              </div>
              <CircleProgress pct={client.progress} size={56} color={col}/>
            </div>
            <MiniChart data={client.progressData} color={col}/>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:"6px" }}>
              {allMonths.map((m,i)=><span key={i} style={{ fontSize:"9px", color:colors.muted }}>{m}</span>)}
            </div>
          </div>

          {program ? (
            <>
              {/* Selettore scheda se più di una */}
              {clientPrograms.length > 1 && (
                <div style={{ display:"flex", gap:"8px", marginBottom:"14px", overflowX:"auto" }}>
                  {clientPrograms.map(p=>(
                    <button key={p.id} onClick={()=>setSelectedProgramId(p.id)}
                      style={{ flexShrink:0, padding:"8px 14px", borderRadius:"10px", border:`1px solid ${program.id===p.id?p.color:colors.border}`, background:program.id===p.id?`${p.color}15`:"transparent", color:program.id===p.id?p.color:colors.muted, fontWeight:"700", fontSize:"12px", cursor:"pointer", whiteSpace:"nowrap" }}>
                      {p.name}
                    </button>
                  ))}
                </div>
              )}

              {/* Cardio o palestra progressiva o normale */}
              {program.tipo==="progressivo" && program.settimane ? (
                <SchedaForza program={program}/>
              ) : program.settimane ? (
                <>
                  <SchedaCardio program={program} onUpdateProgram={onUpdateProgram}/>
                </>
              ) : (
                <>
                  <AvviaSessione client={client} program={program} sessions={sessions} setSessions={setSessions} setClients={setClients} onUpdateClient={onUpdateClient}/>

              <div>
                {(() => {
                  const workout = program.workout;
                  const rendered = [];
                  let i = 0;
                  while (i < workout.length) {
                    const ex = workout[i];

                    // Separatore blocco
                    if (ex.sets === 0) {
                      rendered.push(
                        <div key={i} style={{ display:"flex", alignItems:"center", gap:"10px", margin:"18px 0 10px" }}>
                          <div style={{ flex:1, height:"1px", background:colors.border }}/>
                          <div style={{ fontSize:"11px", fontWeight:"800", color:program.color, textTransform:"uppercase", letterSpacing:"1.5px", whiteSpace:"nowrap" }}>{ex.name}</div>
                          <div style={{ flex:1, height:"1px", background:colors.border }}/>
                        </div>
                      );
                      i++; continue;
                    }

                    // Raggruppa esercizi con stesso campo superserie
                    if (ex.superserie) {
                      const gruppo = [];
                      const ssKey = ex.superserie;
                      let j = i;
                      while (j < workout.length && workout[j].superserie === ssKey) {
                        gruppo.push({ ex: workout[j], idx: j });
                        j++;
                      }
                      rendered.push(
                        <div key={`ss-${i}`} style={{ marginBottom:"12px", border:`2px solid ${program.color}`, borderRadius:"14px", overflow:"hidden" }}>
                          {/* Header superserie */}
                          <div style={{ background:`${program.color}20`, padding:"8px 14px", display:"flex", alignItems:"center", gap:"8px" }}>
                            <div style={{ fontSize:"11px", fontWeight:"800", color:program.color, letterSpacing:"1px" }}>⚡ SUPERSERIE</div>
                            <div style={{ fontSize:"10px", color:colors.muted }}>{gruppo.map(g=>g.ex.name).join("  ↔  ")}</div>
                          </div>
                          {/* Esercizi nel gruppo */}
                          {gruppo.map(({ex: gex, idx}, gi) => {
                            const isEditing = editingEx === idx;
                            const data = isEditing ? exDraft : gex;
                            const exNum = workout.slice(0,idx).filter(e=>e.sets>0).length + 1;
                            return (
                              <div key={idx} style={{ padding:"12px 14px", borderTop: gi>0?`1px solid ${colors.border}`:"none" }}>
                                <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"10px" }}>
                                  <div style={{ width:"22px", height:"22px", borderRadius:"6px", background:`${program.color}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:"800", color:program.color, flexShrink:0 }}>{gi===0?"A":gi===1?"B":"C"}</div>
                                  <div style={{ flex:1, fontSize:"14px", fontWeight:"800" }}>{gex.name}</div>
                                  {!isEditing
                                    ? <div style={{ display:"flex", gap:"6px" }}>
                                        <button onClick={()=>startEditEx(idx,gex)} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"8px", color:colors.muted, padding:"4px 10px", fontSize:"11px", cursor:"pointer" }}>✏️</button>
                                      </div>
                                    : <div style={{ display:"flex", gap:"6px" }}>
                                        <button onClick={cancelEx} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"8px", color:colors.muted, padding:"4px 10px", fontSize:"11px", cursor:"pointer" }}>✕</button>
                                        <button onClick={()=>saveEx(idx)} style={{ background:colors.success, border:"none", borderRadius:"8px", color:colors.bg, padding:"4px 12px", fontSize:"11px", fontWeight:"800", cursor:"pointer" }}>Salva</button>
                                      </div>
                                  }
                                </div>
                                {/* Serie avvicinamento */}
                                {(data.warmup && data.warmup.length > 0) && (
                                  <div style={{ marginBottom:"10px" }}>
                                    <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"6px", fontWeight:"700" }}>Avvicinamento</div>
                                    {data.warmup.map((w,wi)=>(
                                      <div key={wi} style={{ display:"flex", alignItems:"center", gap:"8px", background:colors.surface, borderRadius:"8px", padding:"7px 10px", marginBottom:"4px" }}>
                                        <div style={{ fontSize:"11px", color:colors.muted, fontWeight:"700", width:"20px" }}>S{wi+1}</div>
                                        <div style={{ flex:1, fontSize:"13px", fontWeight:"700", color:colors.muted }}>{w.kg}{String(w.kg||"").replace(/[^0-9.]/g,"")===String(w.kg||"")&&w.kg?"kg":""}</div>
                                        <div style={{ fontSize:"12px", color:colors.muted }}>{w.reps} rip.</div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {/* Serie forza */}
                                {(data.forza && data.forza.length > 0) && (
                                  <div>
                                    <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"6px", fontWeight:"700" }}>Serie</div>
                                    {data.forza.map((f,fi)=>(
                                      <div key={fi} style={{ display:"flex", alignItems:"center", gap:"8px", background:colors.card, borderRadius:"8px", padding:"8px 10px", marginBottom:"4px", borderLeft:`3px solid ${program.color}` }}>
                                        <div style={{ fontSize:"11px", color:program.color, fontWeight:"800", width:"20px" }}>{fi+1}</div>
                                        <div style={{ flex:1, fontSize:"15px", fontWeight:"800", color:program.color }}>{f.kg}{String(f.kg||"").replace(/[^0-9.]/g,"")===String(f.kg||"")&&f.kg&&!String(f.kg).includes("+")?"kg":""}</div>
                                        <div style={{ fontSize:"13px", color:colors.text }}>{f.reps} rip.</div>
                                        <div style={{ fontSize:"11px", color:colors.muted }}>{f.rest}</div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      );
                      i = j; continue;
                    }

                    // Esercizio normale
                    const isEditing = editingEx === i;
                    const data = isEditing ? exDraft : ex;
                    const exNum = workout.slice(0,i).filter(e=>e.sets>0).length + 1;
                    const normalCard = (
                    <div key={i} style={{ ...card, marginBottom:"10px", borderLeft:`3px solid ${program.color}` }}>
                      {/* Nome + controlli */}
                      <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"14px" }}>
                        {/* Frecce su/giù */}
                        <div style={{ display:"flex", flexDirection:"column", gap:"2px", flexShrink:0 }}>
                          <button onClick={()=>moveEx(i,-1)} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"6px", color:colors.muted, width:"22px", height:"20px", fontSize:"10px", cursor:"pointer", lineHeight:1, display:"flex", alignItems:"center", justifyContent:"center" }}>▲</button>
                          <button onClick={()=>moveEx(i,+1)} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"6px", color:colors.muted, width:"22px", height:"20px", fontSize:"10px", cursor:"pointer", lineHeight:1, display:"flex", alignItems:"center", justifyContent:"center" }}>▼</button>
                        </div>
                        <div style={{ width:"22px", height:"22px", borderRadius:"6px", background:`${program.color}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:"800", color:program.color, flexShrink:0 }}>{exNum}</div>
                        <div style={{ flex:1, fontSize:"15px", fontWeight:"800" }}>{ex.name}</div>
                        {!isEditing
                          ? <div style={{ display:"flex", gap:"6px" }}>
                              <button onClick={()=>startEditEx(i,ex)} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"8px", color:colors.muted, padding:"4px 10px", fontSize:"11px", fontWeight:"700", cursor:"pointer" }}>✏️</button>
                              <button onClick={()=>setConfirmDelete(i)} style={{ background:"transparent", border:`1px solid ${colors.danger}40`, borderRadius:"8px", color:colors.danger, padding:"4px 10px", fontSize:"11px", cursor:"pointer" }}>🗑</button>
                            </div>
                          : <div style={{ display:"flex", gap:"6px" }}>
                              <button onClick={cancelEx} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"8px", color:colors.muted, padding:"4px 10px", fontSize:"11px", cursor:"pointer" }}>✕</button>
                              <button onClick={()=>saveEx(i)} style={{ background:colors.success, border:"none", borderRadius:"8px", color:colors.bg, padding:"4px 12px", fontSize:"11px", fontWeight:"800", cursor:"pointer" }}>Salva</button>
                            </div>
                        }
                      </div>

                      {/* Conferma eliminazione */}
                      {confirmDelete===i && (
                        <div style={{ background:`${colors.danger}15`, borderRadius:"10px", padding:"10px 14px", marginBottom:"12px", display:"flex", alignItems:"center", gap:"10px" }}>
                          <div style={{ flex:1, fontSize:"12px", fontWeight:"600", color:colors.danger }}>Eliminare "{ex.name}"?</div>
                          <button onClick={()=>setConfirmDelete(null)} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"8px", padding:"5px 10px", fontSize:"11px", color:colors.muted, cursor:"pointer" }}>No</button>
                          <button onClick={()=>{ const w=[...program.workout]; w.splice(i,1); onUpdateProgram({...program,workout:w}); setConfirmDelete(null); }} style={{ background:colors.danger, border:"none", borderRadius:"8px", padding:"5px 12px", fontSize:"11px", fontWeight:"800", color:"white", cursor:"pointer" }}>Sì, elimina</button>
                        </div>
                      )}

                      {/* Avvicinamento */}
                      {/* Avvicinamento — mostra se warmup esistente O se in editing e exDraft ha warmup */}
                      {(data.warmup && data.warmup.length > 0) || (isEditing && exDraft.warmup && exDraft.warmup.length > 0) ? (
                        <div style={{ marginBottom:"12px" }}>
                          <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px", fontWeight:"700" }}>Avvicinamento · rec. 60s</div>
                          <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
                            {((isEditing ? exDraft.warmup : data.warmup)||[]).map((w, wi) => (
                              <div key={wi} style={{ display:"flex", alignItems:"center", gap:"8px", background:colors.surface, borderRadius:"8px", padding:"8px 10px" }}>
                                <div style={{ fontSize:"11px", color:colors.muted, fontWeight:"700", width:"20px", flexShrink:0 }}>S{wi+1}</div>
                                {isEditing ? (
                                  <>
                                    {smallInput(w.kg, v=>updateWarmupDraft(wi,"kg",v), "70px", "kg")}
                                    <span style={{ fontSize:"12px", color:colors.muted }}>×</span>
                                    {smallInput(w.reps, v=>updateWarmupDraft(wi,"reps",v), "50px", "rip")}
                                    <span style={{ fontSize:"11px", color:colors.muted, flex:1 }}>rip.</span>
                                    <button onClick={()=>removeWarmupDraft(wi)} style={{ background:"transparent", border:"none", color:colors.danger, fontSize:"18px", cursor:"pointer", fontWeight:"700", padding:"0" }}>×</button>
                                  </>
                                ) : (
                                  <>
                                    <div style={{ flex:1, fontSize:"14px", fontWeight:"800", color:colors.muted }}>{w.kg}{String(w.kg||"").replace(/[^0-9.]/g,"")===String(w.kg||"")&&w.kg?"kg":""}</div>
                                    <div style={{ fontSize:"13px", color:colors.muted }}>{w.reps} rip.</div>
                                    <div style={{ fontSize:"11px", color:colors.muted }}>60s</div>
                                  </>
                                )}
                              </div>
                            ))}
                            {isEditing && (
                              <button onClick={addWarmupDraft} style={{ ...btnStyle("ghost"), fontSize:"12px", padding:"7px", marginTop:"2px" }}>+ Serie avvic.</button>
                            )}
                          </div>
                        </div>
                      ) : null}

                      {/* Forza / Volume */}
                      {((data.forza && data.forza.length > 0) || (isEditing && exDraft.forza && exDraft.forza.length > 0)) && (() => {
                        const serie = (isEditing ? exDraft.forza : data.forza)||[];
                        const forzaSerie = serie.filter(f=>f.tipo!=="volume");
                        const volumeSerie = serie.filter(f=>f.tipo==="volume");
                        let fIdx=0, vIdx=0;
                        const renderRow = (f, fi, tipoColor, isVol) => (
                          <div key={fi} style={{ display:"flex", alignItems:"center", gap:"6px", background:`${tipoColor}10`, borderRadius:"8px", padding:"8px 10px", border:`1px solid ${tipoColor}30` }}>
                            <div style={{ fontSize:"11px", color:tipoColor, fontWeight:"800", width:"20px", flexShrink:0 }}>
                              {isVol ? `V${fi+1}` : `F${fi+1}`}
                            </div>
                            {isEditing ? (
                              <>
                                {smallInput(f.kg,   v=>{ const nf=[...exDraft.forza]; const ri=serie.indexOf(f); nf[ri]={...nf[ri],kg:v};   setExDraft(p=>({...p,forza:nf})); }, "65px", "kg")}
                                <span style={{ fontSize:"11px", color:colors.muted }}>×</span>
                                {smallInput(f.reps, v=>{ const nf=[...exDraft.forza]; const ri=serie.indexOf(f); nf[ri]={...nf[ri],reps:v}; setExDraft(p=>({...p,forza:nf})); }, "45px", "rip")}
                                <span style={{ fontSize:"11px", color:colors.muted }}>·</span>
                                {smallInput(f.rest, v=>{ const nf=[...exDraft.forza]; const ri=serie.indexOf(f); nf[ri]={...nf[ri],rest:v}; setExDraft(p=>({...p,forza:nf})); }, "55px", "rec")}
                                <button onClick={()=>{ const ri=exDraft.forza.indexOf(f); const nf=exDraft.forza.filter((_,ix)=>ix!==ri); setExDraft(p=>({...p,forza:nf})); }} style={{ background:"transparent", border:"none", color:colors.danger, fontSize:"18px", cursor:"pointer", fontWeight:"700", padding:"0", marginLeft:"auto" }}>×</button>
                              </>
                            ) : (
                              <>
                                <div style={{ flex:1, fontSize:"14px", fontWeight:"800", color:colors.text }}>{f.kg}{String(f.kg||"").replace(/[^0-9.]/g,"")===String(f.kg||"")&&f.kg?"kg":""}</div>
                                <div style={{ fontSize:"13px", color:colors.muted }}>{f.reps} rip.</div>
                                <div style={{ fontSize:"11px", color:colors.muted, marginLeft:"4px" }}>rec. {f.rest}</div>
                              </>
                            )}
                          </div>
                        );
                        return (
                          <>
                            {forzaSerie.length > 0 && (
                              <div style={{ marginBottom:"10px" }}>
                                <div style={{ fontSize:"10px", color:program.color, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px", fontWeight:"700" }}>Forza</div>
                                <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
                                  {forzaSerie.map((f,fi) => renderRow(f, fi, program.color, false))}
                                </div>
                              </div>
                            )}
                            {volumeSerie.length > 0 && (
                              <div style={{ marginBottom:"4px" }}>
                                <div style={{ fontSize:"10px", color:colors.blue, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px", fontWeight:"700" }}>Volume</div>
                                <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
                                  {volumeSerie.map((f,fi) => renderRow(f, fi, colors.blue, true))}
                                </div>
                              </div>
                            )}
                            {isEditing && (
                              <AddSerieButton exDraft={exDraft} setExDraft={setExDraft} color={program.color}/>
                            )}
                          </>
                        );
                      })()}
                      {!data.forza && !data.warmup && (
                        <div style={{ display:"flex", gap:"8px" }}>
                          {["sets","reps","rest"].map((field,fi)=>(
                            <div key={fi} style={{ flex:1, background:colors.surface, borderRadius:"10px", padding:"10px 6px", textAlign:"center" }}>
                              <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"4px" }}>{field==="sets"?"Serie":field==="reps"?"Rip.":"Rec."}</div>
                              <div style={{ fontSize:field==="rest"?"16px":"26px", fontWeight:"800", color:field==="sets"?program.color:colors.text, lineHeight:"1", marginTop:field==="rest"?"5px":"0" }}>{data[field]}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Riepilogo kg */}
                      {data.forza && data.forza.length > 0 && !isEditing && (() => {
                        const parseKg = s => parseFloat(String(s).replace(/[^0-9.]/g,""))||0;
                        const kgForza = data.forza.map(f=>parseKg(f.kg));
                        const totForza = data.forza.reduce((a,f)=>a + parseKg(f.kg)*parseFloat(f.reps||0),0);
                        const kgWarmup = (data.warmup||[]).reduce((a,w)=>a + parseKg(w.kg)*parseFloat(w.reps||0),0);
                        const totAssoluto = totForza + kgWarmup;
                        const minKg = Math.min(...kgForza);
                        const maxKg = Math.max(...kgForza);
                        return (
                          <div style={{ marginTop:"12px", background:colors.surface, borderRadius:"10px", padding:"12px" }}>
                            <div style={{ fontSize:"10px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"10px", fontWeight:"700" }}>Totali</div>
                            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px" }}>
                              {[
                                { label:"Serie totali",  value: data.forza.length,                                   color: program.color },
                                { label:"Rip. totali",   value: data.forza.reduce((a,f)=>a+(parseFloat(f.reps)||0),0), color: colors.text },
                                { label:"Vol. forza",    value: `${totForza.toFixed(0)}kg`,                          color: colors.text },
                                { label:"Vol. totale",   value: `${totAssoluto.toFixed(0)}kg`,                       color: colors.text },
                              ].map((s,si)=>(
                                <div key={si} style={{ textAlign:"center", background:colors.card, borderRadius:"8px", padding:"10px 4px" }}>
                                  <div style={{ fontSize:"9px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:"4px" }}>{s.label}</div>
                                  <div style={{ fontSize:"16px", fontWeight:"800", color:s.color }}>{s.value}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })()}

                      {ex.note && !isEditing && <div style={{ fontSize:"11px", color:colors.muted, marginTop:"10px", lineHeight:"1.5" }}>{ex.note}</div>}
                    </div>
                    );
                    rendered.push(normalCard);
                    i++;
                  }
                  return rendered;
                })()}
              </div>

              {/* Aggiungi esercizio */}
              <AddEsercizioInline program={program} programOverride={program} setProgramOverride={setProgramOverride}/>

            </>
          )}
            </>
          ) : (
            <div style={{ ...card, textAlign:"center", padding:"40px 20px" }}>
              <div style={{ fontSize:"32px", marginBottom:"12px" }}>📋</div>
              <div style={{ fontWeight:"700", fontSize:"16px", marginBottom:"8px" }}>Nessuna scheda assegnata</div>
              <div style={{ fontSize:"13px", color:colors.muted }}>Vai nella sezione <strong>Schede</strong> per assegnare una scheda a questo cliente.</div>
            </div>
          )}
        </div>
      )}

      {tab==="prima" && <PrimaSessioneTab client={client} onUpdateClient={onUpdateClient}/>}

      {tab==="nutrizione" && <NutrizioneTab client={client}/>}

      {tab==="medico" && (
        <MedicoTab client={client} onUpdateClient={onUpdateClient}/>
      )}

      {tab==="elite" && (
        <PerformanceElite client={client} sessions={sessions} onUpdateClient={onUpdateClient}/>
      )}

      {tab==="storico" && (
        <div>
          <div style={{ ...card, marginBottom:"14px" }}>
            <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"14px" }}>Ultime sessioni</div>
            {(client.history||[]).length===0 && (
              <div style={{ textAlign:"center", padding:"20px", color:colors.muted, fontSize:"13px" }}>Nessuna sessione registrata</div>
            )}
            {(client.history||[]).map((h,i)=>(
              <div key={i} style={{ padding:"12px 0", borderBottom:i<client.history.length-1?`1px solid ${colors.border}`:"none" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
                  <div style={{ width:"40px", textAlign:"center", flexShrink:0 }}>
                    <div style={{ fontSize:"11px", fontWeight:"700" }}>{h.date.split(" ")[0]}</div>
                    <div style={{ fontSize:"10px", color:colors.muted }}>{h.date.split(" ")[1]||""}</div>
                  </div>
                  <div style={{ width:"1px", height:"32px", background:colors.border }}/>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:"13px", fontWeight:"600" }}>{h.type}</div>
                    <div style={{ fontSize:"11px", color:colors.muted }}>{h.duration}</div>
                  </div>
                  <div style={{ display:"flex", gap:"2px" }}>
                    {[1,2,3,4,5].map(s=><span key={s} style={{ fontSize:"11px", color:s<=(h.rating||5)?colors.accent:colors.border }}>★</span>)}
                  </div>
                </div>
                {/* Note PT private */}
                {h.notaPT && (
                  <div style={{ marginTop:"8px", marginLeft:"52px", background:`${colors.orange}10`, border:`1px solid ${colors.orange}30`, borderRadius:"8px", padding:"8px 10px", fontSize:"12px", color:colors.orange }}>
                    🔒 {h.notaPT}
                  </div>
                )}
                {/* Carichi sessione */}
                {h.carichi && h.carichi.length>0 && (
                  <div style={{ marginTop:"6px", marginLeft:"52px", display:"flex", flexWrap:"wrap", gap:"6px" }}>
                    {h.carichi.map((c,ci)=>(
                      <span key={ci} style={{ fontSize:"11px", background:colors.surface, borderRadius:"6px", padding:"3px 8px", color:colors.muted, fontWeight:"600" }}>
                        {c.nome.split(" ")[0]}: <span style={{ color:colors.accent }}>{c.kg}kg</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Statistiche reali */}
          <div style={card}>
            <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"14px" }}>Statistiche</div>
            {(()=>{
              const hist = client.history||[];
              const totSess = client.sessions||0;
              const avgRating = hist.length>0 ? (hist.reduce((a,h)=>a+(h.rating||5),0)/hist.length).toFixed(1) : "—";
              const meseCurr = new Date().getMonth();
              const sessQuesto = sessions.filter(s=>s.clientId===client.id && new Date(s.date).getMonth()===meseCurr).length;
              return [
                { label:"Sessioni totali",        value:`${totSess}`,       color:colors.text },
                { label:"Sessioni questo mese",   value:`${sessQuesto}`,    color:colors.blue },
                { label:"Rating medio",           value:`${avgRating} ★`,   color:colors.accent },
              ].map((s,i)=>(
                <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:i<2?`1px solid ${colors.border}`:"none" }}>
                  <span style={{ fontSize:"13px", color:colors.muted }}>{s.label}</span>
                  <span style={{ fontSize:"14px", fontWeight:"800", color:s.color }}>{s.value}</span>
                </div>
              ));
            })()}
          </div>
        </div>
      )}

      {tab==="cassa" && (
        <CassaCliente client={client} sessions={sessions} setSessions={setSessions} onUpdateClient={onUpdateClient}/>
      )}
    </div>
  );
}

// ─── PAGES ────────────────────────────────────────────────────────────────────
function Dashboard({ isMobile, onClientClick, sessions, clients, appointments, onNavigate, expiryWarnings, onOpenBriefing }) {
  const progressDataGlobal = [65,70,72,75,74,78,80,82,81,85,88,90];
  const todayStr = new Date().toISOString().slice(0,10);
  const pendingTotal = sessions.filter(s=>!s.pagato).reduce((a,s)=>a+s.tariffa,0);
  const todayApps = appointments.filter(a=>a.date===todayStr).sort((a,b)=>a.time.localeCompare(b.time));
  const weekApps = appointments.filter(a=>{ const d=new Date(a.date); const t=new Date(); const diff=(d-t)/(1000*60*60*24); return diff>=-1 && diff<=7; });
  const meseCurr = new Date().getMonth();
  const incassatoMese = sessions.filter(s=>s.pagato && new Date(s.date).getMonth()===meseCurr).reduce((a,s)=>a+s.tariffa,0);

  const stats = [
    { label:"Agenda",        value:weekApps.length,         delta:"prossimi 7 giorni",                                    pos:true,  page:"schedule",  color:colors.text },
    { label:"Nuovo Cliente", value:"+",                     delta:"aggiungi",                                              pos:true,  page:"newclient", color:colors.accent },
    { label:"Clienti",       value:clients.length,          delta:`${clients.filter(c=>!sessions.some(s=>s.clientId===c.id)&&c.tag!=="VIP").length} nuovi`,   pos:true,  page:"clients",   color:colors.text },
    { label:"Cassa",         value:`€${pendingTotal}`,      delta:`${sessions.filter(s=>!s.pagato).length} in attesa`,    pos:pendingTotal===0, page:"cassa", color:pendingTotal>0?colors.orange:colors.text },
  ];
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px" }}>
        <div>
          <div style={{ fontSize:isMobile?"22px":"28px", fontWeight:"800", letterSpacing:"-0.5px" }}>Buongiorno, Coach 👋</div>
          <div style={{ fontSize:"11px", color:colors.muted, marginTop:"2px" }}>Build 19/05 · Dati aggiornati</div>
          <div style={{ fontSize:"13px", color:colors.muted, marginTop:"4px" }}>{new Date().toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"})}</div>
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", marginBottom:"14px" }}>
        {stats.map((s,i)=>(
          <div key={i} onClick={()=>onNavigate(s.page)}
            style={{ ...card, padding:"14px 16px", cursor:"pointer", transition:"border-color 0.2s" }}
            onMouseEnter={e=>e.currentTarget.style.borderColor=colors.accent+"60"}
            onMouseLeave={e=>e.currentTarget.style.borderColor=colors.border}>
            <div style={{ fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>{s.label}</div>
            <div style={{ fontSize:"24px", fontWeight:"800", marginTop:"2px", letterSpacing:"-1px", color:s.color }}>{s.value}</div>
            <div style={{ fontSize:"11px", color:s.pos?colors.success:colors.orange, marginTop:"2px" }}>{s.pos?"↑":"⏳"} {s.delta}</div>
          </div>
        ))}
      </div>
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"15px", fontWeight:"700", marginBottom:"12px", display:"flex", justifyContent:"space-between" }}>
          <span>Progressi — 12 mesi</span><span style={{ fontSize:"11px", color:colors.muted, fontWeight:"400" }}>media</span>
        </div>
        <MiniChart data={progressDataGlobal}/>
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:"6px" }}>
          {allMonths.map((m,i)=><span key={i} style={{ fontSize:"9px", color:colors.muted }}>{m}</span>)}
        </div>
      </div>
      <div style={card}>
        <div style={{ fontSize:"15px", fontWeight:"700", marginBottom:"12px" }}>Sessioni Oggi</div>
        {todayApps.length===0 ? (
          <div style={{ textAlign:"center", padding:"20px", color:colors.muted, fontSize:"13px" }}>Nessuna sessione oggi</div>
        ) : todayApps.map((a,i)=>{
          const client=clients.find(c=>c.id===a.clientId);
          return (
            <div key={a.id} onClick={()=>client&&onClientClick(client)} style={{ display:"flex", alignItems:"center", gap:"12px", padding:"12px", borderRadius:"12px", background:`${colors.accent}10`, border:`1px solid ${colors.accent}30`, marginBottom:"8px", cursor:"pointer" }}>
              <div style={avatarStyle(colors.accent,38)}>{client?.avatar||"?"}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:"14px", fontWeight:"600" }}>{a.clientName}</div>
                <div style={{ fontSize:"11px", color:colors.muted }}>{a.note||"Sessione"}</div>
              </div>
              <div style={{ fontSize:"15px", fontWeight:"800", color:colors.accent }}>{a.time}</div>
            </div>
          );
        })}
      </div>

      {/* Avvisi scadenza appuntamenti */}
      {expiryWarnings && expiryWarnings.length>0 && (
        <div style={{ ...card, marginBottom:"14px", borderLeft:`3px solid ${colors.orange}` }}>
          <div style={{ fontSize:"13px", fontWeight:"700", color:colors.orange, marginBottom:"10px" }}>⚠️ Appuntamenti in scadenza</div>
          {expiryWarnings.map((w,i)=>(
            <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:i<expiryWarnings.length-1?`1px solid ${colors.border}`:"none" }}>
              <div style={{ fontSize:"13px", fontWeight:"600" }}>{w.client.name}</div>
              <div style={{ fontSize:"12px", color:colors.orange, fontWeight:"700" }}>
                {w.rimasti} {w.rimasti===1?"appuntamento rimasto":"appuntamenti rimasti"}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats PT del mese */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"12px" }}>📊 Le tue stats — {new Date().toLocaleDateString("it-IT",{month:"long"})}</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px" }}>
          {[
            { label:"Incassato", value:`€${incassatoMese}`, color:colors.success },
            { label:"Sessioni", value:sessions.filter(s=>new Date(s.date).getMonth()===new Date().getMonth()).length, color:colors.accent },
            { label:"Clienti attivi", value:clients.filter(c=>sessions.some(s=>s.clientId===c.id&&new Date(s.date).getMonth()===new Date().getMonth())).length, color:colors.blue },
            { label:"Da incassare", value:`€${pendingTotal}`, color:pendingTotal>0?colors.orange:colors.success },
          ].map((s,i)=>(
            <div key={i} style={{ background:colors.surface, borderRadius:"10px", padding:"12px", textAlign:"center" }}>
              <div style={{ fontSize:"9px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px" }}>{s.label}</div>
              <div style={{ fontSize:"20px", fontWeight:"800", color:s.color, marginTop:"4px" }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

function Clients({ isMobile, onClientClick, sessions, clients }) {
  const [search, setSearch] = useState("");
  const filtered = clients.filter(c=>c.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"18px" }}>
        <div><div style={{ fontSize:isMobile?"22px":"28px", fontWeight:"800" }}>Clienti</div><div style={{ fontSize:"13px", color:colors.muted, marginTop:"2px" }}>{clients.length} registrati</div></div>
        <button style={btnStyle("primary")}>+ Aggiungi</button>
      </div>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cerca cliente..." style={{ width:"100%", background:colors.card, border:`1px solid ${colors.border}`, borderRadius:"12px", padding:"12px 16px", color:colors.text, fontSize:"14px", outline:"none", marginBottom:"14px" }}/>
      {filtered.map(c=>{
        const pending=sessions.filter(s=>s.clientId===c.id&&!s.pagato);
        return (
          <div key={c.id} onClick={()=>onClientClick(c)} style={{ ...card, marginBottom:"10px", cursor:"pointer" }} onMouseEnter={e=>e.currentTarget.style.borderColor=colors.accent+"60"} onMouseLeave={e=>e.currentTarget.style.borderColor=colors.border}>
            <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"10px" }}>
              <div style={{ position:"relative" }}>
                <div style={avatarStyle(colors.accent,44)}>{c.avatar}</div>
                {pending.length>0&&<span style={{ position:"absolute", top:"-4px", right:"-4px", width:"16px", height:"16px", borderRadius:"50%", background:colors.orange, fontSize:"9px", fontWeight:"800", color:colors.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>{pending.length}</span>}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                  <span style={{ fontWeight:"700", fontSize:"15px" }}>{c.name}</span>
                  <span style={tagStyle(getClientTag(c,sessions))}>{getClientTag(c,sessions)}</span>
                </div>
                <div style={{ fontSize:"12px", color:colors.muted, marginTop:"2px" }}>{c.goal} · {c.age}a · €{c.tariffa}/sess.</div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:"6px" }}>
                <CircleProgress pct={c.progress} size={46} color={c.progress>75?colors.success:c.progress>40?colors.accent:colors.danger}/>
                <span style={{ fontSize:"18px", color:colors.muted }}>›</span>
              </div>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:"12px" }}>
              <span style={{ color:colors.muted }}>{c.sessions} sessioni · {c.pagamentoFineMese?"Fine mese":"Paga subito"}</span>
              {pending.length>0 ? <span style={{ color:colors.orange, fontWeight:"700" }}>€{pending.reduce((a,s)=>a+s.tariffa,0)} in attesa</span> : <span style={{ color:colors.success, fontWeight:"700" }}>✓ In pari</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── LIBRERIA TEMPLATE ────────────────────────────────────────────────────────
const TEMPLATE_TAGS = ["Tutti","💪 Forza","🔄 Circuito","🏃 Corsa","⚖️ Funzionale","🏋️ Ipertrofia"];

const LIBRERIA = [
  { id:"tpl_1", name:"Metodo Performance · Base",    tag:"💪 Forza",       color:"#E8FF47", level:"Base",        desc:"Panca+Lat Machine, Stacco+Rematore · avvic. + forza + volume" },
  { id:"tpl_2", name:"Metodo Performance · Elite",   tag:"💪 Forza",       color:"#E8FF47", level:"Elite",       desc:"Stessa struttura Base con carichi Elite · superserie agonista/antagonista" },
  { id:"tpl_3", name:"Scheda Gambe + Braccia",       tag:"💪 Forza",       color:"#A8E6CF", level:"Intermedio",  desc:"Squat, Affondi, Bulgarian · Curl, Tricep, Dip · rec. 90s/60s" },
  { id:"tpl_4", name:"Circuito Cardio · 4 Giri",    tag:"🔄 Circuito",    color:"#FF6B6B", level:"Intermedio",  desc:"4 esercizi × 4 giri · rec. 30s · sessione addomi integrata" },
  { id:"tpl_5", name:"Total Body",                   tag:"🔄 Circuito",    color:"#74B9FF", level:"Base",        desc:"Dorsale + Gambe + Braccia · rec. 60s · adatto a principianti" },
  { id:"tpl_6", name:"Programma Corsa · 10km",       tag:"🏃 Corsa",       color:"#FF9F43", level:"Progressivo", desc:"16 settimane · riattivazione → consolidamento → ritmo gara" },
  { id:"tpl_7", name:"Programma Corsa · Benessere",  tag:"🏃 Corsa",       color:"#74B9FF", level:"Fisso",       desc:"Settimana tipo fissa · mercoledì veloce + domenica lunga" },
  { id:"tpl_8", name:"Scheda Atletica · Flessori",   tag:"⚖️ Funzionale",  color:"#C9B1FF", level:"Compensazione", desc:"Skip, balzi monogamba, affondo isometrico · post corsa · 15 min" },
  { id:"tpl_9", name:"Scheda Gambe + Dorso · Forza", tag:"💪 Forza",       color:"#FF9F43", level:"Intermedio",  desc:"Squat, Leg Extension, Affondi · Pulley, Military Press, Alzate" },
];

function Programs({ isMobile, programs, clients, onAddProgram, onUpdateProgram, onClientClick }) {
  const [tab, setTab] = useState("libreria"); // libreria | archivio
  const [tagFiltro, setTagFiltro] = useState("Tutti");
  const [assigning, setAssigning] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [confirmDel, setConfirmDel] = useState(null);

  // Schede clienti — raggruppate per cliente
  const clienteArchivio = clients.map(c=>{
    const schede = programs.filter(p=>p.clientId===c.id);
    return { ...c, schede };
  }).filter(c=>c.schede.length>0);

  const libreraFiltrata = tagFiltro==="Tutti" ? LIBRERIA : LIBRERIA.filter(t=>t.tag===tagFiltro);

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"18px" }}>
        <div>
          <div style={{ fontSize:isMobile?"22px":"28px", fontWeight:"800" }}>Schede</div>
          <div style={{ fontSize:"13px", color:colors.muted, marginTop:"2px" }}>{programs.length} assegnate · {LIBRERIA.length} template</div>
        </div>
      </div>

      {/* Tab Libreria / Archivio */}
      <div style={{ display:"flex", background:colors.card, borderRadius:"12px", padding:"4px", marginBottom:"18px", border:`1px solid ${colors.border}` }}>
        {[{v:"libreria",l:"📚 Libreria"},{v:"archivio",l:"👤 Clienti"}].map(t=>(
          <button key={t.v} onClick={()=>setTab(t.v)} style={{ flex:1, padding:"10px", borderRadius:"9px", border:"none", cursor:"pointer", fontWeight:"700", fontSize:"13px", background:tab===t.v?colors.accent:"transparent", color:tab===t.v?colors.bg:colors.muted }}>
            {t.l}
          </button>
        ))}
      </div>

      {/* ── LIBRERIA TEMPLATE ── */}
      {tab==="libreria" && (
        <div>
          {/* Filtro tag */}
          <div style={{ display:"flex", gap:"6px", marginBottom:"16px", overflowX:"auto", paddingBottom:"4px" }}>
            {TEMPLATE_TAGS.map(t=>(
              <button key={t} onClick={()=>setTagFiltro(t)} style={{ flexShrink:0, padding:"6px 12px", borderRadius:"20px", border:`1px solid ${tagFiltro===t?colors.accent:colors.border}`, background:tagFiltro===t?`${colors.accent}15`:"transparent", color:tagFiltro===t?colors.accent:colors.muted, fontWeight:"700", fontSize:"12px", cursor:"pointer" }}>
                {t}
              </button>
            ))}
          </div>

          {libreraFiltrata.map(t=>(
            <div key={t.id} style={{ ...card, marginBottom:"10px", borderLeft:`3px solid ${t.color}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"8px" }}>
                <div style={{ flex:1, minWidth:0 }}>
                  {editingId===t.id ? (
                    <input value={editName} onChange={e=>setEditName(e.target.value)} autoFocus
                      style={{ width:"100%", background:colors.surface, border:`1px solid ${colors.accent}`, borderRadius:"8px", padding:"6px 10px", color:colors.text, fontSize:"15px", fontWeight:"700", outline:"none" }}/>
                  ) : (
                    <div style={{ fontSize:"15px", fontWeight:"800" }}>{t.name}</div>
                  )}
                  <div style={{ fontSize:"11px", color:t.color, fontWeight:"700", marginTop:"2px" }}>{t.tag} · {t.level}</div>
                </div>
                <div style={{ display:"flex", gap:"6px", flexShrink:0 }}>
                  {editingId===t.id ? (
                    <>
                      <button onClick={()=>setEditingId(null)} style={{ ...btnStyle("ghost"), padding:"4px 10px", fontSize:"11px" }}>Annulla</button>
                      <button onClick={()=>setEditingId(null)} style={{ background:colors.success, border:"none", borderRadius:"8px", padding:"4px 12px", fontSize:"11px", fontWeight:"800", color:colors.bg, cursor:"pointer" }}>✓</button>
                    </>
                  ) : (
                    <button onClick={()=>{ setEditingId(t.id); setEditName(t.name); }} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"8px", padding:"4px 10px", color:colors.muted, fontSize:"11px", cursor:"pointer" }}>✏️</button>
                  )}
                </div>
              </div>
              <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"12px" }}>{t.desc}</div>

              {/* Assegna */}
              {assigning===t.id ? (
                <div>
                  <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"8px", fontWeight:"600" }}>Assegna a quale cliente?</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:"6px", marginBottom:"10px" }}>
                    {clients.map(c=>(
                      <button key={c.id} onClick={()=>{
                        const base = programs.find(p=>p.name===t.name) || { workout:[], weeks:12, exercises:0 };
                        const newProg = { ...JSON.parse(JSON.stringify(base)), id:Date.now(), name:t.name, client:c.name, clientId:c.id, color:t.color, level:t.level };
                        onAddProgram(newProg);
                        setAssigning(null);
                      }} style={{ textAlign:"left", background:colors.surface, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"10px 14px", cursor:"pointer", color:colors.text, fontSize:"13px", fontWeight:"600", display:"flex", alignItems:"center", gap:"10px" }}>
                        <div style={avatarStyle(colors.accent,32)}>{c.avatar}</div>
                        <div>
                          <div>{c.name}</div>
                          <div style={{ fontSize:"11px", color:colors.muted }}>{programs.filter(p=>p.clientId===c.id).length} schede attive</div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <button onClick={()=>setAssigning(null)} style={{ ...btnStyle("ghost"), width:"100%", fontSize:"12px" }}>Annulla</button>
                </div>
              ) : (
                <button onClick={()=>setAssigning(t.id)} style={{ ...btnStyle("primary"), width:"100%" }}>Assegna a cliente →</button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── ARCHIVIO CLIENTI ── */}
      {tab==="archivio" && (
        <div>
          {clienteArchivio.length===0 ? (
            <div style={{ ...card, textAlign:"center", padding:"40px" }}>
              <div style={{ fontSize:"32px", marginBottom:"12px" }}>📂</div>
              <div style={{ fontWeight:"700" }}>Nessuna scheda assegnata</div>
              <div style={{ fontSize:"13px", color:colors.muted, marginTop:"6px" }}>Vai nella Libreria e assegna una scheda</div>
            </div>
          ) : clienteArchivio.map(c=>(
            <div key={c.id} style={{ ...card, marginBottom:"14px" }}>
              {/* Header cliente */}
              <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"14px", cursor:"pointer" }} onClick={()=>onClientClick(c)}>
                <div style={avatarStyle(colors.accent,40)}>{c.avatar}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:"15px", fontWeight:"800" }}>{c.name}</div>
                  <div style={{ fontSize:"12px", color:colors.muted }}>{c.schede.length} schede assegnate</div>
                </div>
                <span style={{ fontSize:"16px", color:colors.muted }}>›</span>
              </div>

              {/* Schede del cliente */}
              {c.schede.map((p,i)=>(
                <div key={p.id} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"10px 12px", borderRadius:"10px", background:colors.surface, marginBottom:"6px", borderLeft:`3px solid ${p.color}` }}>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:"13px", fontWeight:"700" }}>{p.name}</div>
                    <div style={{ fontSize:"11px", color:p.color, fontWeight:"600" }}>{p.level||"Custom"} · {p.settimane?`${p.weeks} sett. cardio`:`${p.exercises||p.workout?.filter(e=>e.sets>0).length||0} esercizi`}</div>
                  </div>
                  <button onClick={()=>onClientClick(c)} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"8px", padding:"4px 10px", color:colors.muted, fontSize:"11px", cursor:"pointer" }}>✏️</button>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Schedule({ isMobile, onClientClick, clients, appointments, setAppointments, sessions, setSessions, onComplete, checkSovrapposizione }) {
  const [showAdd, setShowAdd] = useState(false);
  const [newApp, setNewApp] = useState({ clientId:"", date:"", time:"", note:"", stato:"programmata" });
  const [vista, setVista] = useState("settimana");
  const [warningOverlap, setWarningOverlap] = useState(null);

  const today = new Date();
  const fmt = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth()+1).padStart(2,"0");
    const g = String(d.getDate()).padStart(2,"0");
    return `${y}-${m}-${g}`;
  };
  const todayStr = fmt(today);

  const [selectedDay, setSelectedDay] = useState(todayStr);
  const [viewMonth, setViewMonth] = useState({ year: today.getFullYear(), month: today.getMonth() });

  const days = Array.from({length:7},(_,i)=>{ const d=new Date(today); d.setDate(today.getDate()+i); return d; });
  const dayApps = appointments.filter(a=>a.date===selectedDay).sort((a,b)=>a.time.localeCompare(b.time));

  const addApp = (forceAdd=false) => {
    if (!newApp.clientId || !newApp.date || !newApp.time) return;
    const cid = parseInt(newApp.clientId);

    // Controllo duplicato stesso cliente stessa data
    const isDuplicate = appointments.some(a=>a.clientId===cid && a.date===newApp.date);
    if(isDuplicate) {
      setWarningOverlap("⚠️ Questo cliente ha già un appuntamento in questa data!");
      return;
    }

    // Controllo sovrapposizione orario
    if(!forceAdd && checkSovrapposizione) {
      const sovr = checkSovrapposizione(newApp.date, newApp.time, cid);
      if(sovr) {
        setWarningOverlap(`⚠️ Alle ${newApp.time} c'è già: ${sovr}. Vuoi aggiungerlo lo stesso?`);
        return;
      }
    }

    const client = clients.find(c=>c.id===cid);
    setAppointments(prev=>[...prev,{ id:Date.now(), ...newApp, clientId:cid, clientName:client?.name||"", tariffa:client?.tariffa||0 }]);
    setShowAdd(false);
    setWarningOverlap(null);
    setNewApp({ clientId:"", date:"", time:"", note:"", stato:"programmata" });
  };

  // Cancella appuntamento E sessione in cassa collegata
  const deleteApp = (appt) => {
    setAppointments(prev=>prev.filter(a=>a.id!==appt.id));
    // Rimuovi sessione in cassa con stessa data e clientId (non pagata)
    setSessions(prev=>prev.filter(s=>!(s.clientId===appt.clientId && s.date===appt.date && !s.pagato)));
  };

  const completeApp = (app) => onComplete(app);

  const weekdays = ["Dom","Lun","Mar","Mer","Gio","Ven","Sab"];
  const months   = ["Gen","Feb","Mar","Apr","Mag","Giu","Lug","Ago","Set","Ott","Nov","Dic"];
  const monthsFull = ["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"];

  const statoColor = (s) => s==="completata"?colors.success:s==="annullata"?colors.danger:colors.accent;
  const statoLabel = (s) => s==="completata"?"✓":s==="annullata"?"✗":"●";

  // Griglia mese — VERSIONE CORRETTA
  // Settimana: Lun Mar Mer Gio Ven Sab Dom
  const firstDay = new Date(viewMonth.year, viewMonth.month, 1);
  const lastDay  = new Date(viewMonth.year, viewMonth.month+1, 0);
  const dowFirst = firstDay.getDay();
  const startPad = dowFirst === 0 ? 6 : dowFirst - 1;
  const totalCells = Math.ceil((startPad + lastDay.getDate()) / 7) * 7;
  const calCells = Array.from({length:totalCells},(_,i)=>{
    const dayNum = i - startPad + 1;
    if (dayNum < 1 || dayNum > lastDay.getDate()) return null;
    const y = viewMonth.year;
    const m = String(viewMonth.month+1).padStart(2,"0");
    const g = String(dayNum).padStart(2,"0");
    return `${y}-${m}-${g}`;
  });

  const prevMonth = () => setViewMonth(p=>{ const d=new Date(p.year,p.month-1,1); return {year:d.getFullYear(),month:d.getMonth()}; });
  const nextMonth = () => setViewMonth(p=>{ const d=new Date(p.year,p.month+1,1); return {year:d.getFullYear(),month:d.getMonth()}; });

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"18px" }}>
        <div>
          <div style={{ fontSize:isMobile?"22px":"28px", fontWeight:"800" }}>Agenda</div>
          <div style={{ fontSize:"13px", color:colors.muted, marginTop:"2px" }}>
            {months[today.getMonth()]} {today.getFullYear()}
          </div>
        </div>
        <div style={{ display:"flex", gap:"8px", alignItems:"center" }}>
          {/* Toggle settimana/mese */}
          <div style={{ display:"flex", background:colors.card, borderRadius:"10px", padding:"3px", border:`1px solid ${colors.border}` }}>
            {["settimana","mese"].map(v=>(
              <button key={v} onClick={()=>setVista(v)} style={{ padding:"6px 12px", borderRadius:"8px", border:"none", cursor:"pointer", fontSize:"12px", fontWeight:"700", background:vista===v?colors.accent:"transparent", color:vista===v?colors.bg:colors.muted }}>
                {v==="settimana"?"7gg":"Mese"}
              </button>
            ))}
          </div>
          <button onClick={()=>setShowAdd(true)} style={btnStyle("primary")}>+ Prenota</button>
        </div>
      </div>

      {vista==="settimana" ? (
        <>
          {/* Strip 7 giorni */}
          <div style={{ display:"flex", gap:"6px", marginBottom:"16px", overflowX:"auto", paddingBottom:"4px" }}>
            {days.map((d,i)=>{
              const ds = fmt(d);
              const count = appointments.filter(a=>a.date===ds).length;
              const isToday = ds===todayStr;
              const isSel   = ds===selectedDay;
              return (
                <div key={i} onClick={()=>setSelectedDay(ds)} style={{ flex:"0 0 auto", width:"46px", padding:"10px 4px", borderRadius:"12px", textAlign:"center", cursor:"pointer", background:isSel?`${colors.accent}15`:colors.card, border:`1px solid ${isSel?colors.accent+"60":colors.border}` }}>
                  <div style={{ fontSize:"10px", color:isSel?colors.accent:colors.muted }}>{weekdays[d.getDay()]}</div>
                  <div style={{ fontSize:"17px", fontWeight:"800", color:isSel?colors.accent:isToday?colors.blue:colors.text, margin:"4px 0 2px" }}>{d.getDate()}</div>
                  <div style={{ fontSize:"9px", color:count>0?colors.accent:colors.muted }}>{count>0?`${count}●`:""}</div>
                </div>
              );
            })}
          </div>

          {/* Sessioni giorno selezionato */}
          <div style={card}>
            <div style={{ fontSize:"15px", fontWeight:"700", marginBottom:"12px" }}>
              {weekdays[new Date(selectedDay+"T12:00:00").getDay()]} {new Date(selectedDay+"T12:00:00").getDate()} {months[new Date(selectedDay+"T12:00:00").getMonth()]}
              {selectedDay===todayStr && <span style={{ fontSize:"11px", color:colors.accent, marginLeft:"8px", fontWeight:"700" }}>OGGI</span>}
            </div>
            {dayApps.length===0 ? (
              <div style={{ textAlign:"center", padding:"24px", color:colors.muted, fontSize:"13px" }}>Nessuna sessione — <span style={{ color:colors.accent, cursor:"pointer" }} onClick={()=>setShowAdd(true)}>prenota ora</span></div>
            ) : (() => {
              // Raggruppa per orario
              const gruppi = {};
              dayApps.forEach(a=>{ if(!gruppi[a.time]) gruppi[a.time]=[]; gruppi[a.time].push(a); });
              return Object.entries(gruppi).sort(([a],[b])=>a.localeCompare(b)).map(([time, apps])=>(
                <div key={time} style={{ marginBottom:"10px" }}>
                  <div style={{ fontSize:"12px", fontWeight:"800", color:colors.accent, marginBottom:"6px" }}>{time}</div>
                  <div style={{ display:"grid", gridTemplateColumns:apps.length>1?`repeat(${Math.min(apps.length,2)}, 1fr)`:"1fr", gap:"6px" }}>
                    {apps.map(a=>{
                      const client = clients.find(c=>c.id===a.clientId);
                      return (
                        <div key={a.id} style={{ display:"flex", flexDirection:"column", padding:"10px", borderRadius:"12px", background:a.stato==="completata"?`${colors.success}10`:a.date===todayStr?`${colors.accent}10`:colors.surface, border:`1px solid ${a.stato==="completata"?colors.success+"40":a.date===todayStr?colors.accent+"40":colors.border}` }}>
                          <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"6px" }}>
                            <div style={avatarStyle(colors.accent,30)}>{client?.avatar||"?"}</div>
                            <div style={{ flex:1, minWidth:0 }}>
                              <div style={{ fontSize:"12px", fontWeight:"700", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{a.clientName}</div>
                              <div style={{ fontSize:"10px", color:colors.muted }}>{a.note||"Sessione"} · €{a.tariffa}</div>
                            </div>
                            <div style={{ fontSize:"11px", fontWeight:"700", color:statoColor(a.stato) }}>{statoLabel(a.stato)}</div>
                          </div>
                          {a.stato==="programmata" && (
                            <div style={{ display:"flex", gap:"4px" }}>
                              <button onClick={()=>onClientClick(client)} style={{ flex:1, background:colors.surface, border:`1px solid ${colors.border}`, borderRadius:"6px", color:colors.text, padding:"4px", fontSize:"10px", cursor:"pointer" }}>👤 Profilo</button>
                              <button onClick={()=>completeApp(a)} style={{ flex:1, background:colors.success, border:"none", borderRadius:"6px", color:colors.bg, padding:"4px", fontSize:"10px", fontWeight:"800", cursor:"pointer" }}>✓</button>
                              <button onClick={()=>deleteApp(a)} style={{ flex:1, background:"transparent", border:`1px solid ${colors.danger}40`, borderRadius:"6px", color:colors.danger, padding:"4px", fontSize:"10px", cursor:"pointer" }}>✕ Cancella</button>
                            </div>
                          )}
                          {a.stato==="completata" && (
                            <button onClick={()=>onClientClick(client)} style={{ background:"transparent", border:`1px solid ${colors.border}`, borderRadius:"6px", color:colors.muted, padding:"4px", fontSize:"10px", cursor:"pointer" }}>👤 Profilo</button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ));
            })()}
          </div>
        </>
      ) : (
        <>
          {/* Navigazione mese */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"12px" }}>
            <button onClick={prevMonth} style={{ ...btnStyle("ghost"), padding:"8px 14px" }}>‹</button>
            <div style={{ fontSize:"16px", fontWeight:"800" }}>{monthsFull[viewMonth.month]} {viewMonth.year}</div>
            <button onClick={nextMonth} style={{ ...btnStyle("ghost"), padding:"8px 14px" }}>›</button>
          </div>

          {/* Intestazione giorni */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:"2px", marginBottom:"4px" }}>
            {["L","M","M","G","V","S","D"].map((d,i)=>(
              <div key={i} style={{ textAlign:"center", fontSize:"10px", color:colors.muted, fontWeight:"700", padding:"4px 0" }}>{d}</div>
            ))}
          </div>

          {/* Celle mese */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:"2px" }}>
            {calCells.map((dateStr,i)=>{
              if (!dateStr) return <div key={i} style={{ minHeight:"44px" }}/>;
              const dayApps2 = appointments.filter(a=>a.date===dateStr);
              const isToday = dateStr===todayStr;
              const isSel   = dateStr===selectedDay;
              const dayNum  = new Date(dateStr+"T12:00:00").getDate();
              const hasApps = dayApps2.length>0;
              const allDone = dayApps2.every(a=>a.stato==="completata");
              return (
                <div key={i} onClick={()=>{ setSelectedDay(dateStr); }}
                  style={{ borderRadius:"8px", padding:"4px 2px", minHeight:"44px", cursor:"pointer",
                    background:isSel?`${colors.accent}20`:isToday?`${colors.blue}15`:colors.card,
                    border:`1px solid ${isSel?colors.accent:isToday?colors.blue+"60":colors.border}`,
                    textAlign:"center", position:"relative" }}>
                  <div style={{ fontSize:"12px", fontWeight:"800",
                    color:isSel?colors.accent:isToday?colors.blue:colors.text }}>{dayNum}</div>
                  {hasApps && (
                    <div style={{ marginTop:"3px", display:"flex", flexDirection:"column", alignItems:"center", gap:"2px" }}>
                      {dayApps2.length<=2 ? dayApps2.map((a,ai)=>(
                        <div key={ai} style={{ width:"90%", height:"4px", borderRadius:"2px",
                          background:a.stato==="completata"?colors.success:colors.accent, opacity:0.9 }}/>
                      )) : (
                        <>
                          <div style={{ width:"90%", height:"4px", borderRadius:"2px", background:allDone?colors.success:colors.accent }}/>
                          <div style={{ fontSize:"8px", color:allDone?colors.success:colors.accent, fontWeight:"800" }}>{dayApps2.length}</div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Legenda */}
          <div style={{ display:"flex", gap:"12px", justifyContent:"center", marginTop:"10px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"4px" }}>
              <div style={{ width:"10px", height:"4px", borderRadius:"2px", background:colors.accent }}/>
              <span style={{ fontSize:"10px", color:colors.muted }}>Programmata</span>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:"4px" }}>
              <div style={{ width:"10px", height:"4px", borderRadius:"2px", background:colors.success }}/>
              <span style={{ fontSize:"10px", color:colors.muted }}>Completata</span>
            </div>
          </div>
          <div style={{ fontSize:"11px", color:colors.muted, textAlign:"center", marginTop:"6px" }}>Tocca un giorno per i dettagli</div>

          {/* Sessioni giorno selezionato */}
          {selectedDay && (() => {
            const dayAppsSelected = appointments.filter(a=>a.date===selectedDay).sort((a,b)=>a.time.localeCompare(b.time));
            const d = new Date(selectedDay+"T12:00:00");
            const label = d.toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"});
            return (
              <div style={{ ...card, marginTop:"14px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
                  <div style={{ fontSize:"13px", fontWeight:"800", textTransform:"capitalize" }}>{label}</div>
                  <div style={{ fontSize:"11px", color:colors.muted }}>{dayAppsSelected.length} sessioni</div>
                </div>
                {dayAppsSelected.length===0 ? (
                  <div style={{ fontSize:"12px", color:colors.muted, textAlign:"center", padding:"10px 0" }}>Nessuna sessione</div>
                ) : dayAppsSelected.map((a,i)=>(
                  <div key={a.id} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"8px 0", borderBottom:i<dayAppsSelected.length-1?`1px solid ${colors.border}`:"none" }}>
                    <div style={{ fontSize:"12px", fontWeight:"800", color:colors.accent, minWidth:"38px" }}>{a.time}</div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:"13px", fontWeight:"700", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{a.clientName}</div>
                      <div style={{ fontSize:"11px", color:colors.muted }}>{a.note}</div>
                    </div>
                    <div style={{ fontSize:"10px", fontWeight:"700", padding:"3px 8px", borderRadius:"6px",
                      background:a.stato==="completata"?`${colors.success}20`:a.stato==="annullata"?`${colors.danger}20`:`${colors.accent}20`,
                      color:a.stato==="completata"?colors.success:a.stato==="annullata"?colors.danger:colors.accent }}>
                      {a.stato==="completata"?"✅":a.stato==="annullata"?"❌":"🔜"}
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </>
      )}

      {/* Modal prenota */}
      {showAdd && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.7)", zIndex:200, display:"flex", alignItems:"flex-end" }} onClick={()=>setShowAdd(false)}>
          <div style={{ background:colors.surface, borderRadius:"20px 20px 0 0", padding:"24px", width:"100%", maxWidth:"480px", margin:"0 auto", paddingBottom:"env(safe-area-inset-bottom,24px)" }} onClick={e=>e.stopPropagation()}>
            <div style={{ fontSize:"17px", fontWeight:"800", marginBottom:"20px" }}>Nuova Sessione</div>

            <div style={{ marginBottom:"14px" }}>
              <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"6px", fontWeight:"600", textTransform:"uppercase", letterSpacing:"1px" }}>Cliente</div>
              <select value={newApp.clientId} onChange={e=>setNewApp(p=>({...p,clientId:e.target.value}))}
                style={{ width:"100%", background:colors.card, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"12px", color:colors.text, fontSize:"14px", outline:"none" }}>
                <option value="">Seleziona cliente...</option>
                {clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px", marginBottom:"14px" }}>
              <div>
                <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"6px", fontWeight:"600", textTransform:"uppercase", letterSpacing:"1px" }}>Data</div>
                <input type="date" value={newApp.date} onChange={e=>setNewApp(p=>({...p,date:e.target.value}))}
                  style={{ width:"100%", background:colors.card, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"11px", color:colors.text, fontSize:"14px", outline:"none" }}/>
              </div>
              <div>
                <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"6px", fontWeight:"600", textTransform:"uppercase", letterSpacing:"1px" }}>Ora</div>
                <input type="time" value={newApp.time} onChange={e=>setNewApp(p=>({...p,time:e.target.value}))}
                  style={{ width:"100%", background:colors.card, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"11px", color:colors.text, fontSize:"14px", outline:"none" }}/>
              </div>
            </div>

            <div style={{ marginBottom:"20px" }}>
              <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"6px", fontWeight:"600", textTransform:"uppercase", letterSpacing:"1px" }}>Note (opzionale)</div>
              <input value={newApp.note} onChange={e=>setNewApp(p=>({...p,note:e.target.value}))} placeholder="Es. Scheda A · Petto e Dorso"
                style={{ width:"100%", background:colors.card, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"12px", color:colors.text, fontSize:"14px", outline:"none" }}/>
            </div>

            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={()=>{setShowAdd(false);setWarningOverlap(null);}} style={{ ...btnStyle("ghost"), flex:1 }}>Annulla</button>
              <button onClick={()=>addApp(false)} style={{ ...btnStyle("primary"), flex:2 }}>Prenota</button>
            </div>

            {/* Warning sovrapposizione */}
            {warningOverlap && (
              <div style={{ background:`${colors.orange}15`, border:`1px solid ${colors.orange}40`, borderRadius:"10px", padding:"12px", marginTop:"10px" }}>
                <div style={{ fontSize:"12px", color:colors.orange, fontWeight:"700", marginBottom:"8px" }}>{warningOverlap}</div>
                <div style={{ display:"flex", gap:"8px" }}>
                  <button onClick={()=>setWarningOverlap(null)} style={{ ...btnStyle("ghost"), flex:1, fontSize:"11px", padding:"6px" }}>Annulla</button>
                  <button onClick={()=>addApp(true)} style={{ background:colors.orange, border:"none", borderRadius:"8px", color:colors.bg, fontSize:"11px", fontWeight:"800", padding:"6px 12px", cursor:"pointer", flex:2 }}>Aggiungi lo stesso</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ProgressPage({ isMobile, onClientClick, clients }) {
  const progressDataGlobal=[65,70,72,75,74,78,80,82,81,85,88,90];
  return (
    <div>
      <div style={{ marginBottom:"18px" }}><div style={{ fontSize:isMobile?"22px":"28px", fontWeight:"800" }}>Progressi</div><div style={{ fontSize:"13px", color:colors.muted, marginTop:"2px" }}>Monitoraggio obiettivi</div></div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", marginBottom:"14px" }}>
        {clients.map(c=>{
          const col=c.progress>75?colors.success:c.progress>40?colors.accent:colors.danger;
          return (
            <div key={c.id} onClick={()=>onClientClick(c)} style={{ ...card, cursor:"pointer" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"12px" }}>
                <div style={avatarStyle(colors.accent,32)}>{c.avatar}</div>
                <div><div style={{ fontWeight:"700", fontSize:"12px" }}>{c.name.split(" ")[0]}</div><div style={{ fontSize:"10px", color:colors.muted }}>{c.goal}</div></div>
              </div>
              <div style={{ display:"flex", justifyContent:"center", marginBottom:"10px" }}><CircleProgress pct={c.progress} size={64} color={col}/></div>
              <div style={{ fontSize:"10px", color:colors.muted, textAlign:"center" }}>{c.sessions} sessioni</div>
              <div style={{ height:"4px", borderRadius:"2px", background:colors.border, overflow:"hidden", marginTop:"8px" }}><div style={{ height:"100%", width:`${c.progress}%`, background:col, transition:"width 0.6s" }}/></div>
            </div>
          );
        })}
      </div>
      <div style={card}>
        <div style={{ fontSize:"15px", fontWeight:"700", marginBottom:"12px", display:"flex", justifyContent:"space-between" }}><span>Andamento medio</span><span style={{ fontSize:"11px", color:colors.muted, fontWeight:"400" }}>12 mesi</span></div>
        <MiniChart data={progressDataGlobal}/>
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:"6px" }}>{allMonths.map((m,i)=><span key={i} style={{ fontSize:"9px", color:colors.muted }}>{m}</span>)}</div>
      </div>
    </div>
  );
}

// ─── NUOVO CLIENTE ────────────────────────────────────────────────────────────
function NuovoCliente({ isMobile, onBack, onSave }) {
  const emptyForm = { name:"", birthDate:"", weight:"", height:"", via:"", paese:"", phone:"", email:"", tariffa:50, pagamentoFineMese:false, goal:"", notes:"" };
  const [form, setForm] = useState(emptyForm);
  const [esercizi, setEsercizi] = useState([]);
  const [showAddEx, setShowAddEx] = useState(false);
  const [newEx, setNewEx] = useState({ name:"", tipo:"forza", warmup:[{kg:"",reps:"10"}], forza:[{kg:"",reps:"",rest:"120s"}] });
  const set = (k,v) => setForm(p=>({...p,[k]:v}));

  const inputStyle = { width:"100%", background:colors.surface, border:`1px solid ${colors.border}`, borderRadius:"10px", padding:"11px 14px", color:colors.text, fontSize:"15px", fontWeight:"600", outline:"none", marginTop:"6px" };
  const fieldLabel = { fontSize:"11px", color:colors.muted, textTransform:"uppercase", letterSpacing:"1px", fontWeight:"600" };
  const si = (val, onChange, w="65px") => (
    <input value={val} onChange={e=>onChange(e.target.value)}
      style={{ width:w, background:colors.bg, border:`1px solid ${colors.border}`, borderRadius:"8px", padding:"6px 8px", color:colors.text, fontSize:"13px", fontWeight:"700", outline:"none", textAlign:"center" }}/>
  );

  const addEsercizio = () => {
    if (!newEx.name) return;
    setEsercizi(p=>[...p, {...newEx}]);
    setNewEx({ name:"", tipo:"forza", warmup:[{kg:"",reps:"10"}], forza:[{kg:"",reps:"",rest:"120s"}] });
    setShowAddEx(false);
  };

  const handleSave = () => {
    if (!form.name || !form.phone) return;
    const initials = form.name.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2);
    onSave({
      id: Date.now(), ...form,
      avatar: initials, tag:"Nuovo", sessions:0, progress:0,
      progressData:[0,0,0,0,0,0,0,0,0,0,0,0],
      history:[], joinDate: new Date().toLocaleDateString("it-IT",{month:"short",year:"numeric"}),
      age: form.birthDate ? new Date().getFullYear()-parseInt(form.birthDate.split("/")[2]) : 0,
    });
  };

  return (
    <div>
      <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"24px" }}>
        <button onClick={onBack} style={{ background:colors.card, border:`1px solid ${colors.border}`, borderRadius:"10px", color:colors.text, padding:"8px 12px", cursor:"pointer", fontSize:"16px", fontWeight:"700", flexShrink:0 }}>←</button>
        <div>
          <div style={{ fontSize:isMobile?"20px":"26px", fontWeight:"800" }}>Nuovo Cliente</div>
          <div style={{ fontSize:"12px", color:colors.muted, marginTop:"2px" }}>Inserisci i dati anagrafici</div>
        </div>
      </div>

      {/* Anagrafica */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"13px", fontWeight:"700", color:colors.accent, marginBottom:"16px", textTransform:"uppercase", letterSpacing:"1px" }}>Anagrafica</div>
        {[
          { label:"Nome e Cognome *", key:"name",      placeholder:"Es. Mario Rossi",     type:"text" },
          { label:"Data di nascita",  key:"birthDate", placeholder:"GG/MM/AAAA",          type:"text" },
          { label:"Peso",             key:"weight",    placeholder:"Es. 80kg",            type:"text" },
          { label:"Altezza",          key:"height",    placeholder:"Es. 178cm",           type:"text" },
          { label:"Via",              key:"via",       placeholder:"Es. Via Roma 12",     type:"text" },
          { label:"Paese",            key:"paese",     placeholder:"Es. Milano",          type:"text" },
          { label:"Telefono *",       key:"phone",     placeholder:"Es. +39 333 1234567", type:"tel"  },
          { label:"Email",            key:"email",     placeholder:"Es. mario@email.com", type:"email"},
        ].map((f,i)=>(
          <div key={i} style={{ marginBottom:"14px" }}>
            <div style={fieldLabel}>{f.label}</div>
            <input type={f.type} value={form[f.key]} onChange={e=>set(f.key,e.target.value)}
              placeholder={f.placeholder} style={inputStyle}/>
          </div>
        ))}
      </div>

      {/* Obiettivo */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"13px", fontWeight:"700", color:colors.accent, marginBottom:"16px", textTransform:"uppercase", letterSpacing:"1px" }}>Obiettivo</div>
        <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
          {["Dimagrimento","Ipertrofia","Forza","Resistenza","Mobilità","Altro"].map(g=>(
            <button key={g} onClick={()=>set("goal",g)} style={{ padding:"9px 14px", borderRadius:"10px", border:`1px solid ${form.goal===g?colors.accent:colors.border}`, background:form.goal===g?`${colors.accent}15`:"transparent", color:form.goal===g?colors.accent:colors.muted, fontWeight:"700", fontSize:"13px", cursor:"pointer" }}>{g}</button>
          ))}
        </div>
      </div>

      {/* Scheda */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"13px", fontWeight:"700", color:colors.accent, marginBottom:"16px", textTransform:"uppercase", letterSpacing:"1px" }}>Scheda Allenamento</div>

        {esercizi.map((ex,i)=>(
          <div key={i} style={{ background:colors.surface, borderRadius:"10px", padding:"10px 12px", marginBottom:"8px", borderLeft:`3px solid ${colors.accent}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontWeight:"700", fontSize:"13px" }}>{ex.name}</div>
              <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                <span style={{ fontSize:"10px", color:colors.accent, textTransform:"uppercase", fontWeight:"700" }}>{ex.tipo}</span>
                <button onClick={()=>setEsercizi(p=>p.filter((_,ix)=>ix!==i))} style={{ background:"transparent", border:"none", color:colors.danger, fontSize:"16px", cursor:"pointer" }}>×</button>
              </div>
            </div>
          </div>
        ))}

        {!showAddEx ? (
          <button onClick={()=>setShowAddEx(true)} style={{ ...btnStyle("ghost"), width:"100%", marginTop:"4px" }}>+ Aggiungi Esercizio</button>
        ) : (
          <div style={{ background:colors.surface, borderRadius:"12px", padding:"14px", marginTop:"8px" }}>
            <div style={{ marginBottom:"12px" }}>
              <div style={fieldLabel}>Nome esercizio</div>
              <input value={newEx.name} onChange={e=>setNewEx(p=>({...p,name:e.target.value}))} placeholder="Es. Panca Piana"
                style={{ ...inputStyle, marginTop:"6px" }}/>
            </div>

            <div style={{ marginBottom:"14px" }}>
              <div style={fieldLabel}>Tipo di serie</div>
              <div style={{ display:"flex", gap:"8px", marginTop:"8px" }}>
                {[
                  {v:"avvicinamento", l:"Avvic."},
                  {v:"forza",         l:"Forza"},
                  {v:"volume",        l:"Volume"},
                ].map(opt=>(
                  <button key={opt.v} onClick={()=>setNewEx(p=>({...p,tipo:opt.v}))}
                    style={{ flex:1, padding:"10px 4px", borderRadius:"10px", border:`1px solid ${newEx.tipo===opt.v?colors.accent:colors.border}`, background:newEx.tipo===opt.v?`${colors.accent}15`:"transparent", color:newEx.tipo===opt.v?colors.accent:colors.muted, fontWeight:"700", fontSize:"13px", cursor:"pointer" }}>
                    {opt.l}
                  </button>
                ))}
              </div>
            </div>

            {/* Serie avvicinamento se tipo forza */}
            {newEx.tipo==="forza" && (
              <div style={{ marginBottom:"12px" }}>
                <div style={{ fontSize:"11px", color:colors.muted, fontWeight:"700", textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px" }}>Serie avvicinamento</div>
                {newEx.warmup.map((w,wi)=>(
                  <div key={wi} style={{ display:"flex", alignItems:"center", gap:"6px", marginBottom:"6px" }}>
                    <span style={{ fontSize:"11px", color:colors.muted, width:"20px" }}>S{wi+1}</span>
                    {si(w.kg,   v=>{ const nw=[...newEx.warmup]; nw[wi]={...nw[wi],kg:v};   setNewEx(p=>({...p,warmup:nw})); })}
                    <span style={{ fontSize:"11px", color:colors.muted }}>×</span>
                    {si(w.reps, v=>{ const nw=[...newEx.warmup]; nw[wi]={...nw[wi],reps:v}; setNewEx(p=>({...p,warmup:nw})); }, "45px")}
                    <span style={{ fontSize:"11px", color:colors.muted }}>rip</span>
                    <button onClick={()=>setNewEx(p=>({...p,warmup:p.warmup.filter((_,ix)=>ix!==wi)}))} style={{ background:"transparent", border:"none", color:colors.danger, fontSize:"16px", cursor:"pointer" }}>×</button>
                  </div>
                ))}
                <button onClick={()=>setNewEx(p=>({...p,warmup:[...p.warmup,{kg:"",reps:"10"}]}))}
                  style={{ ...btnStyle("ghost"), fontSize:"11px", padding:"5px 10px" }}>+ Avvic.</button>
              </div>
            )}

            {/* Serie forza/volume */}
            <div style={{ marginBottom:"12px" }}>
              <div style={{ fontSize:"11px", color:newEx.tipo==="volume"?colors.blue:colors.accent, fontWeight:"700", textTransform:"uppercase", letterSpacing:"1px", marginBottom:"8px" }}>
                {newEx.tipo==="volume"?"Serie volume":"Serie forza"}
              </div>
              {newEx.forza.map((f,fi)=>(
                <div key={fi} style={{ display:"flex", alignItems:"center", gap:"6px", marginBottom:"6px" }}>
                  <span style={{ fontSize:"11px", color:colors.muted, width:"20px" }}>{newEx.tipo==="volume"?`V${fi+1}`:`F${fi+1}`}</span>
                  {si(f.kg,   v=>{ const nf=[...newEx.forza]; nf[fi]={...nf[fi],kg:v};   setNewEx(p=>({...p,forza:nf})); })}
                  <span style={{ fontSize:"11px", color:colors.muted }}>×</span>
                  {si(f.reps, v=>{ const nf=[...newEx.forza]; nf[fi]={...nf[fi],reps:v}; setNewEx(p=>({...p,forza:nf})); }, "45px")}
                  <span style={{ fontSize:"11px", color:colors.muted }}>rip</span>
                  {si(f.rest, v=>{ const nf=[...newEx.forza]; nf[fi]={...nf[fi],rest:v}; setNewEx(p=>({...p,forza:nf})); }, "55px")}
                  <button onClick={()=>setNewEx(p=>({...p,forza:p.forza.filter((_,ix)=>ix!==fi)}))} style={{ background:"transparent", border:"none", color:colors.danger, fontSize:"16px", cursor:"pointer" }}>×</button>
                </div>
              ))}
              <button onClick={()=>setNewEx(p=>({...p,forza:[...p.forza,{kg:"",reps:"",rest:"120s"}]}))}
                style={{ ...btnStyle("ghost"), fontSize:"11px", padding:"5px 10px" }}>+ Serie</button>
            </div>

            <div style={{ display:"flex", gap:"8px" }}>
              <button onClick={()=>setShowAddEx(false)} style={{ ...btnStyle("ghost"), flex:1 }}>Annulla</button>
              <button onClick={addEsercizio} style={{ ...btnStyle("primary"), flex:2 }}>Aggiungi</button>
            </div>
          </div>
        )}
      </div>

      {/* Tariffa */}
      <div style={{ ...card, marginBottom:"14px" }}>
        <div style={{ fontSize:"13px", fontWeight:"700", color:colors.accent, marginBottom:"16px", textTransform:"uppercase", letterSpacing:"1px" }}>Tariffa & Pagamento</div>
        <div style={fieldLabel}>Tariffa per sessione</div>
        <div style={{ display:"flex", gap:"8px", marginTop:"8px", marginBottom:"16px" }}>
          {TARIFFE.map(t=>(
            <button key={t} onClick={()=>set("tariffa",t)} style={{ flex:1, padding:"10px 0", borderRadius:"10px", border:`1px solid ${form.tariffa===t?colors.accent:colors.border}`, background:form.tariffa===t?`${colors.accent}15`:"transparent", color:form.tariffa===t?colors.accent:colors.muted, fontWeight:"700", fontSize:"14px", cursor:"pointer" }}>€{t}</button>
          ))}
        </div>
        <div style={fieldLabel}>Modalità pagamento</div>
        <div style={{ display:"flex", gap:"8px", marginTop:"8px" }}>
          {[{v:false,l:"Paga subito"},{v:true,l:"Fine mese"}].map(opt=>(
            <button key={String(opt.v)} onClick={()=>set("pagamentoFineMese",opt.v)} style={{ flex:1, padding:"10px", borderRadius:"10px", border:`1px solid ${form.pagamentoFineMese===opt.v?colors.accent:colors.border}`, background:form.pagamentoFineMese===opt.v?`${colors.accent}15`:"transparent", color:form.pagamentoFineMese===opt.v?colors.accent:colors.muted, fontWeight:"700", fontSize:"13px", cursor:"pointer" }}>{opt.l}</button>
          ))}
        </div>
      </div>

      {/* Note */}
      <div style={{ ...card, marginBottom:"24px" }}>
        <div style={{ fontSize:"13px", fontWeight:"700", color:colors.accent, marginBottom:"16px", textTransform:"uppercase", letterSpacing:"1px" }}>Note Coach</div>
        <textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="Annotazioni, patologie, preferenze..." rows={3}
          style={{ ...inputStyle, resize:"none", lineHeight:"1.6" }}/>
      </div>

      <div style={{ display:"flex", gap:"10px", paddingBottom:"16px" }}>
        <button onClick={onBack} style={{ ...btnStyle("ghost"), flex:1 }}>Annulla</button>
        <button onClick={handleSave} style={{ ...btnStyle("primary"), flex:2 }}>Crea Cliente</button>
      </div>
    </div>
  );
}

// ─── SHELL ────────────────────────────────────────────────────────────────────
const navItems = [
  { id:"dashboard", label:"Home",    icon:"⊞" },
  { id:"schedule",  label:"Agenda",  icon:"◷" },
  { id:"clients",   label:"Clienti", icon:"◉" },
  { id:"programs",  label:"Schede",  icon:"◫" },
  { id:"cassa",     label:"Cassa",   icon:"€"  },
];

// ─── PERSISTENT STORAGE ──────────────────────────────────────────────────────
function usePersisted(key, defaultValue) {
  return useState(defaultValue);
}

// ─── NOTIFICA DATI MANCANTI ───────────────────────────────────────────────────
const CAMPI_OBBLIGATORI = ["birthDate","weight","height","via","paese","phone","email"];

function useMissingInfoAlert(appointments, clients) {
  const [alert, setAlert] = useState(null);
  const [dismissed, setDismissed] = useState([]);

  useEffect(()=>{
    const check = () => {
      const now = new Date();
      const todayStr = now.toISOString().slice(0,10);
      const prossime = appointments.filter(a=>a.stato==="programmata" && a.date===todayStr);

      for (const app of prossime) {
        const key = `${app.id}`;
        if (dismissed.includes(key)) continue;

        const [hh,mm] = app.time.split(":").map(Number);
        const sessTime = new Date(now);
        sessTime.setHours(hh, mm, 0, 0);
        const diffMin = (sessTime - now) / 60000;

        if (diffMin <= 10 && diffMin > -5) {
          const client = clients.find(c=>c.id===app.clientId);
          if (!client) continue;
          const mancanti = CAMPI_OBBLIGATORI.filter(f=>!client[f]||client[f]==="—"||client[f]==="");
          if (mancanti.length > 0) {
            setAlert({ app, client, mancanti, key });
            return;
          }
        }
      }
    };

    check();
    const t = setInterval(check, 30000); // ogni 30 secondi
    return ()=>clearInterval(t);
  }, [appointments, clients, dismissed]);

  const dismiss = (key) => {
    setDismissed(p=>[...p,key]);
    setAlert(null);
  };

  return [alert, dismiss];
}

function MissingInfoAlert({ alert, onDismiss, onGoToClient, isMobile }) {
  if (!alert) return null;
  const { client, mancanti, app } = alert;

  const labelMap = { birthDate:"Data di nascita", weight:"Peso", height:"Altezza", via:"Via", paese:"Paese", phone:"Telefono", email:"Email" };

  return (
    <div style={{ position:"fixed", top:isMobile?"72px":"16px", right:"16px", zIndex:500, maxWidth:"320px", background:colors.surface, borderRadius:"16px", padding:"16px", border:`1px solid ${colors.orange}`, boxShadow:`0 8px 32px rgba(0,0,0,0.4)` }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"10px" }}>
        <div style={{ fontSize:"13px", fontWeight:"800", color:colors.orange }}>⏰ Sessione tra poco!</div>
        <button onClick={()=>onDismiss(alert.key)} style={{ background:"transparent", border:"none", color:colors.muted, fontSize:"18px", cursor:"pointer", lineHeight:1 }}>×</button>
      </div>
      <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"4px" }}>{client.name}</div>
      <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"10px" }}>ore {app.time} · {app.note}</div>
      <div style={{ fontSize:"12px", color:colors.orange, marginBottom:"10px" }}>
        ⚠️ Dati mancanti: {mancanti.map(f=>labelMap[f]).join(", ")}
      </div>
      <div style={{ display:"flex", gap:"8px" }}>
        <button onClick={()=>onDismiss(alert.key)} style={{ ...btnStyle("ghost"), flex:1, fontSize:"11px", padding:"7px" }}>Dopo</button>
        <button onClick={()=>{ onGoToClient(client); onDismiss(alert.key); }} style={{ ...btnStyle("primary"), flex:2, fontSize:"11px", padding:"7px" }}>Vai al profilo →</button>
      </div>
    </div>
  );
}

// ─── AVVISO SCADENZA APPUNTAMENTI ────────────────────────────────────────────
function useAppointmentExpiry(appointments, clients) {
  const warnings = clients.map(c=>{
    const futuri = appointments.filter(a=>a.clientId===c.id && a.stato==="programmata" && a.date>=new Date().toISOString().slice(0,10));
    return futuri.length <= 2 && futuri.length > 0 ? { client:c, rimasti:futuri.length, ultima:futuri[futuri.length-1]?.date } : null;
  }).filter(Boolean);
  return warnings;
}

// ─── BRIEFING MATTUTINO ───────────────────────────────────────────────────────
function MorningBriefing({ clients, appointments, sessions, onClose, onClientClick, onNavigate, onRegisterSession, sessConfermate, setSessConfermate }) {
  const today = new Date();
  const todayStr = today.toISOString().slice(0,10);
  const tomorrowStr = new Date(today.getTime()+86400000).toISOString().slice(0,10);
  const weekdays = ["Domenica","Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato"];
  const months = ["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
  const giornoLabel = `${weekdays[today.getDay()]} ${today.getDate()} ${months[today.getMonth()]}`;

  // Sessioni passate non ancora completamente gestite
  const ieri = new Date(today.getTime()-86400000).toISOString().slice(0,10);
  const sessPassate = appointments.filter(a=>
    a.stato==="programmata" &&
    a.date >= ieri &&
    a.date <= todayStr &&
    !["registrato_pagato","registrato_fineMese","assente"].includes(sessConfermate[a.id]) &&
    (a.date < todayStr || parseInt(a.time.replace(":","")) <= parseInt(`${today.getHours()}${String(today.getMinutes()).padStart(2,"0")}`))
  );

  // Sessioni oggi
  const sessioniOggi = appointments.filter(a=>a.date===todayStr && a.stato==="programmata")
    .sort((a,b)=>a.time.localeCompare(b.time));

  // Sessioni domani
  const sessioniDomani = appointments.filter(a=>a.date===tomorrowStr && a.stato==="programmata")
    .sort((a,b)=>a.time.localeCompare(b.time));

  // Info mancanti
  const campiBase = ["phone","email","weight","height","birthDate"];
  const clientiInfoMancanti = clients.filter(c=>campiBase.some(f=>!c[f]||c[f]==="—"||c[f]===""));

  // Rinnovi imminenti
  const rinnovi = clients.map(c=>{
    const futuri = appointments.filter(a=>a.clientId===c.id && a.stato==="programmata" && a.date>=todayStr);
    return futuri.length<=2&&futuri.length>0 ? {...c, rimasti:futuri.length} : null;
  }).filter(Boolean);

  // Compleanni oggi/domani
  const compleanni = clients.filter(c=>{
    if (!c.birthDate||c.birthDate==="—") return false;
    const parts = c.birthDate.split("/");
    if (parts.length<2) return false;
    const giorno = parts[0], mese = parts[1];
    const t = `${String(today.getDate()).padStart(2,"0")}/${String(today.getMonth()+1).padStart(2,"0")}`;
    const dom = `${String(new Date(today.getTime()+86400000).getDate()).padStart(2,"0")}/${String(new Date(today.getTime()+86400000).getMonth()+1).padStart(2,"0")}`;
    return `${giorno}/${mese}`===t || `${giorno}/${mese}`===dom;
  });

  // Clienti inattivi (>14 giorni senza sessione)
  const inattivi = clients.filter(c=>{
    const ultime = sessions.filter(s=>s.clientId===c.id);
    if (ultime.length===0) return false;
    const ultima = ultime.sort((a,b)=>b.date.localeCompare(a.date))[0];
    const diff = (today - new Date(ultima.date))/(1000*60*60*24);
    return diff>14;
  });

  // Incasso oggi
  const incassoOggi = sessioniOggi.reduce((a,s)=>a+s.tariffa,0);

  const [confirmIdx, setConfirmIdx] = useState(null);

  return (
    <div style={{ position:"fixed", inset:0, background:`${colors.bg}F0`, zIndex:300, overflowY:"auto", display:"flex", alignItems:"flex-start", justifyContent:"center", padding:"20px" }}>
      <div style={{ width:"100%", maxWidth:"480px", paddingBottom:"32px" }}>

        {/* Header */}
        <div style={{ textAlign:"center", padding:"32px 0 24px" }}>
          <div style={{ fontSize:"36px", marginBottom:"8px" }}>☀️</div>
          <div style={{ fontSize:"22px", fontWeight:"800" }}>Buongiorno Luigi!</div>
          <div style={{ fontSize:"14px", color:colors.muted, marginTop:"4px" }}>{giornoLabel}</div>
        </div>

        {/* Sessioni passate da confermare */}
        {sessPassate.length>0 && (
          <div style={{ ...card, marginBottom:"12px", borderLeft:`3px solid ${colors.danger}` }}>
            <div style={{ fontSize:"14px", fontWeight:"700", color:colors.danger, marginBottom:"12px" }}>❓ Sessioni da confermare</div>
            {sessPassate.map((a,i)=>{
              const client = clients.find(c=>c.id===a.clientId);
              const stato = sessConfermate[a.id];
              return (
                <div key={i} style={{ padding:"10px 0", borderBottom:i<sessPassate.length-1?`1px solid ${colors.border}`:"none" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"8px" }}>
                    <div style={avatarStyle(colors.accent,32)}>{client?.avatar||"?"}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:"13px", fontWeight:"700" }}>{a.clientName}</div>
                      <div style={{ fontSize:"11px", color:colors.muted }}>{a.date===todayStr?"Oggi":"Ieri"} ore {a.time} · {a.note}</div>
                      <div style={{ fontSize:"11px", color:colors.accent, fontWeight:"700" }}>€{a.tariffa} · {client?.pagamentoFineMese?"Fine mese":"Paga subito"}</div>
                    </div>
                  </div>

                  {/* Step 1 — ha fatto lezione? */}
                  {!stato && (
                    <div style={{ display:"flex", gap:"8px" }}>
                      <button onClick={()=>setSessConfermate(p=>({...p,[a.id]:"conferma_pagamento"}))}
                        style={{ flex:1, background:`${colors.success}20`, border:`1px solid ${colors.success}`, borderRadius:"8px", padding:"8px", color:colors.success, fontWeight:"700", fontSize:"12px", cursor:"pointer" }}>
                        ✓ Sì, ha fatto lezione
                      </button>
                      <button onClick={()=>{
                        setSessConfermate(p=>({...p,[a.id]:"assente"}));
                      }} style={{ flex:1, background:`${colors.danger}15`, border:`1px solid ${colors.danger}40`, borderRadius:"8px", padding:"8px", color:colors.danger, fontWeight:"700", fontSize:"12px", cursor:"pointer" }}>
                        ✕ Non è venuto
                      </button>
                    </div>
                  )}

                  {/* Step 2 — conferma pagamento */}
                  {stato==="conferma_pagamento" && (
                    <div>
                      <div style={{ fontSize:"12px", color:colors.muted, marginBottom:"8px", fontWeight:"600" }}>
                        💶 Come ha pagato?
                      </div>
                      <div style={{ display:"flex", gap:"8px" }}>
                        <button onClick={()=>{
                          // Registra sessione pagata subito
                          if(onRegisterSession) onRegisterSession(a, true);
                          setSessConfermate(p=>({...p,[a.id]:"registrato_pagato"}));
                        }} style={{ flex:1, background:`${colors.success}20`, border:`1px solid ${colors.success}`, borderRadius:"8px", padding:"8px", color:colors.success, fontWeight:"700", fontSize:"11px", cursor:"pointer" }}>
                          ✓ Pagato ora — €{a.tariffa}
                        </button>
                        <button onClick={()=>{
                          // Registra sessione fine mese
                          if(onRegisterSession) onRegisterSession(a, false);
                          setSessConfermate(p=>({...p,[a.id]:"registrato_fineMese"}));
                        }} style={{ flex:1, background:`${colors.orange}15`, border:`1px solid ${colors.orange}40`, borderRadius:"8px", padding:"8px", color:colors.orange, fontWeight:"700", fontSize:"11px", cursor:"pointer" }}>
                          ⏳ Fine mese
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Stato finale */}
                  {stato==="registrato_pagato" && (
                    <div style={{ padding:"8px 12px", borderRadius:"8px", background:`${colors.success}15`, fontSize:"12px", fontWeight:"700", color:colors.success }}>
                      ✓ Sessione registrata — €{a.tariffa} incassati in cassa
                    </div>
                  )}
                  {stato==="registrato_fineMese" && (
                    <div style={{ padding:"8px 12px", borderRadius:"8px", background:`${colors.orange}15`, fontSize:"12px", fontWeight:"700", color:colors.orange }}>
                      ⏳ Sessione registrata — €{a.tariffa} in attesa fine mese
                    </div>
                  )}
                  {stato==="assente" && (
                    <div style={{ padding:"8px 12px", borderRadius:"8px", background:`${colors.danger}15`, fontSize:"12px", fontWeight:"700", color:colors.danger }}>
                      ✕ Assente — nessuna sessione registrata
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Sessioni oggi */}
        <div style={{ ...card, marginBottom:"12px", borderTop:`3px solid ${colors.accent}` }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"12px" }}>
            <div style={{ fontSize:"14px", fontWeight:"700" }}>📅 Sessioni oggi</div>
            <div style={{ fontSize:"13px", fontWeight:"800", color:colors.accent }}>€{incassoOggi}</div>
          </div>
          {sessioniOggi.length===0 ? (
            <div style={{ fontSize:"13px", color:colors.muted, textAlign:"center", padding:"8px" }}>Nessuna sessione oggi — giornata libera! 🎉</div>
          ) : sessioniOggi.map((a,i)=>{
            const client = clients.find(c=>c.id===a.clientId);
            return (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"10px 0", borderBottom:i<sessioniOggi.length-1?`1px solid ${colors.border}`:"none" }}>
                <div style={{ fontSize:"13px", fontWeight:"800", color:colors.accent, width:"40px", flexShrink:0 }}>{a.time}</div>
                <div style={avatarStyle(colors.accent,32)}>{client?.avatar||"?"}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:"13px", fontWeight:"700" }}>{a.clientName}</div>
                  <div style={{ fontSize:"11px", color:colors.muted }}>{a.note||"Sessione"}</div>
                </div>
                <div style={{ fontSize:"12px", fontWeight:"700", color:colors.success }}>€{a.tariffa}</div>
              </div>
            );
          })}
        </div>

        {/* Sessioni domani */}
        {sessioniDomani.length>0 && (
          <div style={{ ...card, marginBottom:"12px" }}>
            <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"12px", color:colors.muted }}>📅 Domani</div>
            {sessioniDomani.map((a,i)=>{
              const client = clients.find(c=>c.id===a.clientId);
              return (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"8px 0", borderBottom:i<sessioniDomani.length-1?`1px solid ${colors.border}`:"none" }}>
                  <div style={{ fontSize:"12px", fontWeight:"800", color:colors.muted, width:"40px", flexShrink:0 }}>{a.time}</div>
                  <div style={avatarStyle(colors.muted,28)}>{client?.avatar||"?"}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:"12px", fontWeight:"700" }}>{a.clientName}</div>
                    <div style={{ fontSize:"11px", color:colors.muted }}>{a.note||"Sessione"}</div>
                  </div>
                  {confirmIdx===a.id ? (
                    <div style={{ display:"flex", gap:"4px" }}>
                      <button onClick={()=>setConfirmIdx(null)} style={{ background:colors.success, border:"none", borderRadius:"6px", color:colors.bg, padding:"4px 8px", fontSize:"11px", fontWeight:"800", cursor:"pointer" }}>✓</button>
                      <button onClick={()=>setConfirmIdx(null)} style={{ background:colors.danger, border:"none", borderRadius:"6px", color:"white", padding:"4px 8px", fontSize:"11px", cursor:"pointer" }}>✕</button>
                    </div>
                  ) : (
                    <button onClick={()=>setConfirmIdx(a.id)} style={{ ...btnStyle("ghost"), padding:"4px 8px", fontSize:"11px" }}>Conferma?</button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Compleanni */}
        {compleanni.length>0 && (
          <div style={{ ...card, marginBottom:"12px", borderLeft:`3px solid ${colors.orange}` }}>
            <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"10px" }}>🎂 Compleanno!</div>
            {compleanni.map((c,i)=>(
              <div key={i} style={{ fontSize:"13px", fontWeight:"600" }}>
                {c.name} — {c.birthDate}
              </div>
            ))}
          </div>
        )}

        {/* Rinnovi imminenti */}
        {rinnovi.length>0 && (
          <div style={{ ...card, marginBottom:"12px", borderLeft:`3px solid ${colors.orange}` }}>
            <div style={{ fontSize:"14px", fontWeight:"700", color:colors.orange, marginBottom:"10px" }}>⚠️ Rinnovo imminente</div>
            {rinnovi.map((c,i)=>(
              <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:i<rinnovi.length-1?`1px solid ${colors.border}`:"none" }}>
                <div style={{ fontSize:"13px", fontWeight:"600" }}>{c.name}</div>
                <div style={{ fontSize:"12px", color:colors.orange, fontWeight:"700" }}>{c.rimasti} appunt. rimasti</div>
              </div>
            ))}
            <div style={{ fontSize:"11px", color:colors.muted, marginTop:"8px" }}>Ricorda: al rinnovo fai sempre il briefing sulla scheda!</div>
          </div>
        )}

        {/* Info mancanti */}
        {clientiInfoMancanti.length>0 && (
          <div style={{ ...card, marginBottom:"12px", borderLeft:`3px solid ${colors.blue}` }}>
            <div style={{ fontSize:"14px", fontWeight:"700", color:colors.blue, marginBottom:"10px" }}>📋 Info mancanti</div>
            {clientiInfoMancanti.map((c,i)=>{
              const mancanti = campiBase.filter(f=>!c[f]||c[f]==="—"||c[f]==="");
              const labels = {phone:"Telefono",email:"Email",weight:"Peso",height:"Altezza",birthDate:"Data nascita"};
              return (
                <div key={i} style={{ padding:"8px 0", borderBottom:i<clientiInfoMancanti.length-1?`1px solid ${colors.border}`:"none" }}>
                  <div style={{ fontSize:"13px", fontWeight:"700" }}>{c.name}</div>
                  <div style={{ fontSize:"11px", color:colors.muted }}>{mancanti.map(f=>labels[f]).join(" · ")}</div>
                </div>
              );
            })}
          </div>
        )}

        {/* Clienti inattivi */}
        {inattivi.length>0 && (
          <div style={{ ...card, marginBottom:"12px", borderLeft:`3px solid ${colors.muted}` }}>
            <div style={{ fontSize:"14px", fontWeight:"700", color:colors.muted, marginBottom:"10px" }}>💤 Inattivi da +14 giorni</div>
            {inattivi.map((c,i)=>(
              <div key={i} style={{ fontSize:"13px", fontWeight:"600", padding:"6px 0", borderBottom:i<inattivi.length-1?`1px solid ${colors.border}`:"none" }}>
                {c.name}
              </div>
            ))}
          </div>
        )}

        {/* Chiudi — bloccato se ci sono sessioni da confermare */}
        {sessPassate.length > 0 ? (
          <div style={{ ...card, textAlign:"center", padding:"14px", marginTop:"8px", marginBottom:"20px", borderLeft:`3px solid ${colors.orange}` }}>
            <div style={{ fontSize:"12px", color:colors.orange, fontWeight:"700" }}>⚠️ Conferma tutte le sessioni prima di continuare</div>
          </div>
        ) : (
          <button onClick={onClose} style={{ ...btnStyle("primary"), width:"100%", padding:"16px", fontSize:"16px", marginTop:"8px", marginBottom:"32px" }}>
            Inizia la giornata 💪
          </button>
        )}

      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedClient, setSelectedClient] = useState(null);
  const [sessions,      setSessions]      = usePersisted("ptcoach_19052026_sessions",      initSessions);
  const [clients,       setClients]       = usePersisted("ptcoach_19052026_clients",        mockClientsBase);
  const [programs,      setPrograms]      = usePersisted("ptcoach_19052026_programs",       mockPrograms);
  const [appointments,  setAppointments]  = usePersisted("ptcoach_19052026_appointments",   initAppointments);
  const isMobileVal = useIsMobile();
  const todayStr = new Date().toISOString().slice(0,10);
  const [showBriefing, setShowBriefing] = useState(false);
  const [sessConfermate, setSessConfermate] = useState({});

  const [missingAlert, dismissAlert] = useMissingInfoAlert(appointments, clients);
  const expiryWarnings = useAppointmentExpiry(appointments, clients);

  const pendingCount = sessions.filter(s=>!s.pagato).length;
  const pendingTotal = sessions.filter(s=>!s.pagato).reduce((a,s)=>a+s.tariffa,0);
  const todayApps = appointments.filter(a=>a.date===new Date().toISOString().slice(0,10));

  // Quando un appuntamento viene completato → crea sessione in cassa + storico cliente
  const handleCompleteAppointment = (app) => {
    setAppointments(prev=>prev.map(a=>a.id===app.id?{...a,stato:"completata"}:a));

    // ── NON aggiunge in cassa se tariffa €0 (clienti gratuiti o sabato Michele) ──
    if(app.tariffa > 0) {
      // ── Controlla duplicati in cassa prima di aggiungere ──
      const exists = sessions.some(s=>s.clientId===app.clientId && s.date===app.date);
      if(!exists) {
        setSessions(prev=>[...prev,{
          id: Date.now(), clientId: app.clientId, date: app.date,
          type: app.note||"Sessione", tariffa: app.tariffa,
          pagato: false, fineMese: clients.find(c=>c.id===app.clientId)?.pagamentoFineMese||false, note:""
        }]);
      }
    }

    // ── Storico cliente sempre aggiornato ──
    const dateObj = new Date(app.date+"T12:00:00");
    const months = ["Gen","Feb","Mar","Apr","Mag","Giu","Lug","Ago","Set","Ott","Nov","Dic"];
    const dateLabel = `${dateObj.getDate()} ${months[dateObj.getMonth()]}`;
    setClients(prev=>prev.map(c=>c.id===app.clientId?{
      ...c,
      sessions: (c.sessions||0)+1,
      history: [{date:dateLabel, type:app.note||"Sessione", duration:"60 min", rating:5}, ...(c.history||[])].slice(0,20)
    }:c));
  };

  // ── Controllo sovrapposizioni prima di aggiungere appuntamento ──
  const gruppiCondivisi = [
    [5,6,24,27],   // Luigi + Michele + Battista + Andrea — Bellini
    [14,15],       // Gianni + Chiara
    [17,18,19,20], // Corso ragazze
  ];
  const checkSovrapposizione = (newDate, newTime, newClientId) => {
    const stessaOra = appointments.filter(a=>
      a.date===newDate && a.time===newTime && a.stato!=="annullata" && a.clientId!==newClientId
    );
    if(stessaOra.length===0) return null;
    // Verifica se è un gruppo condiviso
    const isGruppo = gruppiCondivisi.some(g=>g.includes(newClientId) && stessaOra.every(a=>g.includes(a.clientId)));
    if(isGruppo) return null;
    return stessaOra.map(a=>a.clientName).join(", ");
  };

  const handleClientClick = (client) => setSelectedClient(client);
  const handleBack = () => setSelectedClient(null);

  const handleUpdateProgram = (updatedProgram) => {
    setPrograms(prev => prev.map(p => p.id===updatedProgram.id ? updatedProgram : p));
  };

  const handleAddProgram = (newProgram) => {
    setPrograms(prev => [...prev, newProgram]);
  };

  const handleUpdateClient = (updated) => {
    setClients(prev => prev.map(c => c.id===updated.id ? updated : c));
    setSelectedClient(updated);
    setSessions(prev => prev.map(s =>
      s.clientId===updated.id && !s.pagato ? {...s, tariffa:updated.tariffa} : s
    ));
  };

  const handleNavigate = (dest) => {
    setSelectedClient(null);
    setPage(dest);
  };

  const renderPage = () => {
    const todayStr = new Date().toISOString().slice(0,10);
    if (selectedClient) return <ClientDetail client={selectedClient} onBack={handleBack} isMobile={isMobileVal} sessions={sessions} setSessions={setSessions} onUpdateClient={handleUpdateClient} programs={programs} onUpdateProgram={handleUpdateProgram} onAddProgram={handleAddProgram} setClients={setClients} appointments={appointments}/>;
    if (page==="dashboard") return <Dashboard isMobile={isMobileVal} onClientClick={handleClientClick} sessions={sessions} clients={clients} appointments={appointments} onNavigate={handleNavigate} expiryWarnings={expiryWarnings} onOpenBriefing={()=>setShowBriefing(true)}/>;
    if (page==="clients")   return <Clients   isMobile={isMobileVal} onClientClick={handleClientClick} sessions={sessions} clients={clients}/>;
    if (page==="cassa")     return <CassaPage  isMobile={isMobileVal} clients={clients} sessions={sessions} setSessions={setSessions} setClients={setClients} onClientClick={handleClientClick} appointments={appointments} setAppointments={setAppointments}/>;
    if (page==="programs")  return <Programs  isMobile={isMobileVal} programs={programs} clients={clients} onAddProgram={handleAddProgram} onUpdateProgram={handleUpdateProgram} onClientClick={handleClientClick}/>;
    if (page==="schedule")  return <Schedule  isMobile={isMobileVal} onClientClick={handleClientClick} clients={clients} appointments={appointments} setAppointments={setAppointments} sessions={sessions} setSessions={setSessions} onComplete={handleCompleteAppointment} checkSovrapposizione={checkSovrapposizione}/>;
    if (page==="newclient") return <NuovoCliente isMobile={isMobileVal} onBack={()=>setPage("clients")} onSave={(c)=>{ setClients(prev=>[...prev,c]); setPage("clients"); }}/>;
    if (page==="progress")  return <ProgressPage isMobile={isMobileVal} onClientClick={handleClientClick} clients={clients}/>;
  };

  const navColor = (id) => !selectedClient && page===id ? colors.accent : colors.muted;
  const navBg    = (id) => !selectedClient && page===id ? `${colors.accent}12` : "transparent";
  const navBL    = (id) => !selectedClient && page===id ? `3px solid ${colors.accent}` : "3px solid transparent";

  return (
    <div style={{ minHeight:"100vh", background:colors.bg, color:colors.text, fontFamily:"'DM Sans','Segoe UI',sans-serif", display:"flex" }}>
      <MissingInfoAlert alert={missingAlert} onDismiss={dismissAlert} onGoToClient={(c)=>{ setSelectedClient(c); }} isMobile={isMobileVal}/>
      {showBriefing && (
        <MorningBriefing
          clients={clients}
          appointments={appointments}
          sessions={sessions}
          sessConfermate={sessConfermate}
          setSessConfermate={setSessConfermate}
          onClose={()=>setShowBriefing(false)}
          onClientClick={handleClientClick}
          onNavigate={handleNavigate}
          onRegisterSession={(appt, pagatoOra)=>{
            setSessions(prev=>[...prev,{
              id: Date.now(),
              clientId: appt.clientId,
              date: appt.date,
              type: appt.note||"Sessione",
              tariffa: appt.tariffa,
              pagato: pagatoOra,
              fineMese: !pagatoOra,
              note: ""
            }]);
            setAppointments(prev=>prev.map(a=>a.id===appt.id?{...a,stato:"completata"}:a));
            setClients(prev=>prev.map(c=>c.id===appt.clientId?{...c,sessions:(c.sessions||0)+1}:c));
          }}
        />
      )}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-thumb { background:${colors.border}; border-radius:2px; }
        input::placeholder { color:${colors.muted}; }
        select option { background:${colors.card}; }
      `}</style>

      {/* Desktop Sidebar */}
      {!isMobileVal && (
        <nav style={{ width:"220px", background:colors.surface, borderRight:`1px solid ${colors.border}`, display:"flex", flexDirection:"column", padding:"24px 0", position:"fixed", top:0, left:0, height:"100vh", zIndex:100 }}>
          <div style={{ padding:"0 20px 24px", borderBottom:`1px solid ${colors.border}`, marginBottom:"12px" }}>
            <div style={{ fontSize:"19px", fontWeight:"800", letterSpacing:"-0.5px" }}>PT<span style={{ color:colors.accent }}>COACH</span></div>
            <div style={{ fontSize:"10px", color:colors.muted, letterSpacing:"2px", textTransform:"uppercase", marginTop:"2px" }}>Personal Trainer Suite</div>
          </div>
          {navItems.map(item=>(
            <div key={item.id} onClick={()=>{ setSelectedClient(null); setPage(item.id); }} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"11px 20px", cursor:"pointer", fontSize:"14px", fontWeight:navColor(item.id)===colors.accent?"700":"400", color:navColor(item.id), background:navBg(item.id), borderLeft:navBL(item.id), position:"relative" }}>
              <span style={{ fontSize:"17px" }}>{item.icon}</span>
              <span>{item.label}</span>
              {item.id==="cassa" && pendingTotal>0 && <span style={{ marginLeft:"auto", background:colors.orange, color:colors.bg, borderRadius:"10px", fontSize:"10px", fontWeight:"800", padding:"2px 7px" }}>€{pendingTotal}</span>}
            </div>
          ))}
          <div style={{ marginTop:"auto", borderTop:`1px solid ${colors.border}`, padding:"16px 20px", display:"flex", alignItems:"center", gap:"10px" }}>
            <div style={{ width:"34px", height:"34px", borderRadius:"10px", background:colors.accent, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"12px", fontWeight:"800", color:colors.bg, flexShrink:0 }}>LM</div>
            <div><div style={{ fontSize:"13px", fontWeight:"700" }}>Luigi Martinelli</div><div style={{ fontSize:"11px", color:colors.muted }}>Personal Trainer</div></div>
          </div>
        </nav>
      )}

      {/* Mobile Top Bar */}
      {isMobileVal && (
        <div style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, background:colors.surface, borderBottom:`1px solid ${colors.border}`, padding:"14px 16px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ fontSize:"18px", fontWeight:"800" }}>PT<span style={{ color:colors.accent }}>COACH</span></div>
          <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
            <button onClick={()=>setShowBriefing(true)} style={{ background:colors.accent, border:"none", borderRadius:"10px", padding:"6px 12px", fontSize:"12px", fontWeight:"800", color:colors.bg, cursor:"pointer" }}>☀️ Briefing</button>
            <div style={{ width:"34px", height:"34px", borderRadius:"10px", background:colors.accent, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"12px", fontWeight:"800", color:colors.bg }}>LM</div>
          </div>
        </div>
      )}

      {/* Main */}
      <main style={{ marginLeft:isMobileVal?0:"220px", flex:1, padding:isMobileVal?"72px 16px 88px":"28px 24px", maxWidth:isMobileVal?"100vw":"calc(100vw - 220px)", overflowX:"hidden" }}>
        {renderPage()}
      </main>

      {/* Mobile Bottom Nav */}
      {isMobileVal && (
        <nav style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:100, background:colors.surface, borderTop:`1px solid ${colors.border}`, display:"flex", paddingBottom:"env(safe-area-inset-bottom,10px)", paddingTop:"8px" }}>
          {navItems.map(item=>(
            <div key={item.id} onClick={()=>{ setSelectedClient(null); setPage(item.id); }} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:"3px", cursor:"pointer", paddingBottom:"4px", color:navColor(item.id), position:"relative" }}>
              <div style={{ width:"40px", height:"28px", borderRadius:"10px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:item.id==="cassa"?"15px":"19px", fontWeight:item.id==="cassa"?"800":"400", background:navBg(item.id), transition:"background 0.2s", position:"relative" }}>
                {item.icon}
                {item.id==="cassa" && pendingTotal>0 && <span style={{ position:"absolute", top:"-2px", right:"0px", minWidth:"14px", height:"14px", borderRadius:"8px", background:colors.orange, fontSize:"8px", fontWeight:"800", color:colors.bg, display:"flex", alignItems:"center", justifyContent:"center", padding:"0 3px" }}>€{pendingTotal}</span>}
              </div>
              <span style={{ fontSize:"10px", fontWeight:navColor(item.id)===colors.accent?"700":"400" }}>{item.label}</span>
            </div>
          ))}
        </nav>
      )}
    </div>
  );
}
