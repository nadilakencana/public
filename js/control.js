var startDegree = 55;
var temp1Id = "a302b52769f710920c1t3w";
var switch1Id = "a3865c96fb4edeaf77p0oe";
var window1Id = "a34aa71f626419b88eqew0";

document.getElementById('s1').addEventListener('click', function(){
	let state = this.className;
	if(state == "switch-box"){
		this.className = "switch-box on";
	}else{
		this.className = "switch-box";
	}
})

document.getElementById('s2').addEventListener('click', async function(){
	let state = this.className;
	if(state == "switch-box"){
		var stateRes = await switchState(switch1Id,1);
		//console.log(stateRes);
		this.className = "switch-box on";
		
	}else{
		var stateRes = await switchState(switch1Id,0);
		//console.log(stateRes);
		this.className = "switch-box";
	}
})

document.getElementById('s3').addEventListener('click', function(){
	let state = this.className;
	if(state == "switch-box"){
		this.className = "switch-box on";
	}else{
		this.className = "switch-box";
	}
})

document.getElementById('s4').addEventListener('click', function(){
	let state = this.className;
	if(state == "switch-box"){
		this.className = "switch-box on";
	}else{
		this.className = "switch-box";
	}
})

document.getElementById('s5').addEventListener('click', function(){
	let state = this.className;
	if(state == "switch-box"){
		this.className = "switch-box on";
	}else{
		this.className = "switch-box";
	}
})


// document.getElementById('s6').addEventListener('click', function(){
// 	let state = this.className;
// 	if(state == "switch-box"){
// 		this.className = "switch-box on";
// 	}else{
// 		this.className = "switch-box";
// 	}
// })
document.getElementById('s7').addEventListener('click', function(){
	let state = this.className;
	if(state == "switch-box"){
		this.className = "switch-box on";
	}else{
		this.className = "switch-box";
	}
})



setInterval(async function(){
	updateGauge1();
	updateGauge2();
}, 10000);

setInterval(async function(){
	var windowState = await getWindowState(window1Id);
	var doorGateBtn = document.getElementById('s6');
	var nextBtn = document.getElementById('s2');
	if(windowState[0].code = "doorcontact_state"){
		if(windowState[0].value){
			doorGateBtn.className = "switch-box on";
			var stateRes = await switchState(switch1Id,1);
			nextBtn.className = "switch-box on";
		}else{
			doorGateBtn.className = "switch-box";
			var stateRes = await switchState(switch1Id,0);
			nextBtn.className = "switch-box";
		}
	}
	//console.log(windowState);
},5000);


async function updateGauge1(){
	let min = 40;
	let max = 55;
	let update = Math.floor(Math.random() * (max - min) + min);
	
	document.getElementById("temp1-value").innerHTML = `${update}<strong>&deg;</strong>`
}


async function updateGauge2(){
	let min = 12;
	let max = 17;
	let update = Math.floor(Math.random() * (max - min) + min);
	
	//console.log("fetch temperature");
	var temp1Res = await getTemp1();
	//console.log(temp1Res);
	if(temp1Res[0].code = "va_temperature"){
		update = temp1Res[0].value / 10 - 5;
	}
	
	
	document.getElementById("temp2-value").innerHTML = `${update}<strong>&deg;</strong>`;
}

const dateElement = document.getElementById('date-element');
const timeElement = document.getElementById('time-element');


function rotateTemp(){
	let tempText = document.getElementsByClassName('temp-val-text');
	let tempBox = document.getElementsByClassName('temp-box');
	
	if(startDegree == 360){
		startDegree = 0;
	}
	startDegree = startDegree + 60;
	

}

function updateDateTime() {
const sekarang = new Date();
	
	const bulanIndonesia = [
		'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
		'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
	];

	const tanggal = String(sekarang.getDate()).padStart(2, '0');
	const bulan = bulanIndonesia[sekarang.getMonth()];
	const tahun = sekarang.getFullYear();
	
	const jam = String(sekarang.getHours()).padStart(2, '0');
	const menit = String(sekarang.getMinutes()).padStart(2, '0');
	
	dateElement.innerHTML = `${tanggal} ${bulan} ${tahun}`;
	timeElement.innerHTML = `${jam}:${menit}`;
}

document.addEventListener("DOMContentLoaded", async function() {
	updateDateTime();
	updateGauge2();
	//getWindowState(window1Id);
	
	var windowState = await getWindowState(window1Id);
	var doorGateBtn = document.getElementById('s6');
	if(windowState[0].code = "doorcontact_state"){
		if(windowState[0].value){
			doorGateBtn.className = "switch-box on";
		}else{
			doorGateBtn.className = "switch-box";
		}
	}
	
	var switchState1 = await getSwitchState(switch1Id);
	var swBtn1 = document.getElementById('s2');
	if(switchState1[0].code = "switch_1"){
		if(switchState1[0].value){
			swBtn1.className = "switch-box on";
		}
	}
	
	
})




setInterval(async function(){
	updateDateTime()
	//var switch1State = await getSwitchState(switch1Id);
	//console.log(switch1State);
	//rotateTemp();
}, 1000)


const API_BASE = "http://localhost:3274/api";
const PROXY_API_KEY = "411de4a139ff0001"; // must match PROXY_API_KEY in .env

async function apiGet(path) {
  const res = await fetch(API_BASE + path, {
	method: "GET",
	headers: {
	  "x-api-key": PROXY_API_KEY,
	  "Content-Type": "application/json"
	}
  });
  if (!res.ok) {
	throw new Error("Server error: " + res.status);
  }
  return res.json();
}

async function getTemp1(){
	let tgtPath = API_BASE + "/status/" + temp1Id;
	const res = await fetch(tgtPath, {
		method: "GET",
		headers: {
		  "x-api-key": PROXY_API_KEY,
		  "Content-Type": "application/json"
		}
	});
	if(!res.ok){
		throw new Error("Server error: " + res.status);
	}
	return res.json();
}

async function getSwitchState(deviceId){
	let tgtPath = API_BASE + "/status/" + deviceId;
	const res = await fetch(tgtPath, {
		method: "GET",
		headers: {
		  "x-api-key": PROXY_API_KEY,
		  "Content-Type": "application/json"
		}
	});
	
	//console.log(res);
	if(!res.ok){
		throw new Error("Server error: " + res.status);
	}
	return res.json();
}

async function getWindowState(deviceId){
	let tgtPath = API_BASE + "/status/" + deviceId;
	const res = await fetch(tgtPath, {
		method: "GET",
		headers: {
		  "x-api-key": PROXY_API_KEY,
		  "Content-Type": "application/json"
		}
	});
	
	//console.log(res);
	if(!res.ok){
		throw new Error("Server error: " + res.status);
	}
	return res.json();
}

async function switchState(deviceId, state){
	let tgtPath = API_BASE + "/devices/" + deviceId + '/commands';
	let data = {
	  "commands": [
		{
		  "code": "switch_1",
		  "value": false
		}
	  ]
	}
	
	if(state){
		data["commands"][0]["value"] = true;
	}
	//console.
	const res = await fetch(tgtPath, {
		method: "POST",
		headers: {
		  "x-api-key": PROXY_API_KEY,
		  "Content-Type": "application/json"
		},
		body: JSON.stringify(data)
	});
	if (!res.ok) {
		throw new Error("Server error: " + res.status);
	}
	return res.json();
}

/*
document.getElementById("btnLoad").addEventListener("click", async () => {
  const out = document.getElementById("out");
  out.textContent = "Loading...";
  try {
	const devices = await apiGet("/devices");
	out.textContent = JSON.stringify(devices, null, 2);
  } catch (err) {
	out.textContent = "Error: " + err.message;
  }
});
*/