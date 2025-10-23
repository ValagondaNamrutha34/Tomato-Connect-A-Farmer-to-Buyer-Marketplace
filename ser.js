const express = require('express');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DATA = path.join(__dirname, 'data');
fs.ensureDirSync(DATA);
const buyersFile = path.join(DATA, 'buyers.json');
const storageFile = path.join(DATA, 'storage.json');
const regsFile = path.join(DATA, 'regs.json');
const msgsFile = path.join(DATA, 'msgs.json');

// Seed sample data
async function seed() {
  if (!await fs.pathExists(buyersFile)) await fs.writeJson(buyersFile, [
    { name:'FreshVeg Traders', location:'Madanapalle', quantityNeededKg:1000, priceOffer:20, contact:'9876543210' }
  ]);
  if (!await fs.pathExists(storageFile)) await fs.writeJson(storageFile, [
    { name:'ColdStore Madanapalle', location:'Madanapalle', capacityKg:10000, rentPerDay:500, contact:'9440001111' }
  ]);
  for (let f of [regsFile, msgsFile]) if (!await fs.pathExists(f)) await fs.writeJson(f, []);
}
seed();

function prices() {
  const markets = ['Madanapalle','Tirupati','Chittoor','Anantapur'];
  return markets.map(m=>({market:m, price:(18+Math.random()*4).toFixed(2)}));
}

app.get('/api/prices', (req,res)=>res.json({timestamp:Date.now(), prices:prices()}));
app.get('/api/buyers', async(req,res)=>res.json({buyers:await fs.readJson(buyersFile)}));
app.post('/api/buyers', async(req,res)=>{const b=await fs.readJson(buyersFile);b.push(req.body);await fs.writeJson(buyersFile,b);res.json({ok:true});});
app.get('/api/storage', async(req,res)=>res.json({storage:await fs.readJson(storageFile)}));
app.post('/api/register', async(req,res)=>{const r=await fs.readJson(regsFile);r.push(req.body);await fs.writeJson(regsFile,r);res.json({ok:true});});
app.post('/api/contact', async(req,res)=>{const m=await fs.readJson(msgsFile);m.push(req.body);await fs.writeJson(msgsFile,m);res.json({ok:true});});

app.listen(3000, ()=>console.log('Backend running on http://localhost:3000'));
