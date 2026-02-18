var LibRuntime;

runOnStartup(async runtime =>
{
	runtime.addEventListener("beforeprojectstart", () => OnBeforeProjectStart(runtime));
});

async function OnBeforeProjectStart(runtime)
{
	runtime.addEventListener("tick", () => Tick(runtime));
}

function Tick(runtime)
{
	LibRuntime = runtime;
}


/// Lib

window.Game_Start = function(){
//	_firstinit(LibRuntime);
	console.log("game started!");
}

function _firstinit(runtime){
	runtime.goToLayout("game");
}

window.Game_Close = function(){
	console.log("game closed!");
}


window.Audio_Callback = function(v){
	c3_callFunction("MasterVolume", [v]);
}
window.Init_Game = function(ts){
	c3_callFunction("InitGame", [ts]);
}

window.First_Init = function(){
	c3_callFunction("go");
}