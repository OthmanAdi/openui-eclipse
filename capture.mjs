import fs from 'node:fs/promises';
const model = process.env.ECLIPSE_MODEL || 'qwen2.5:3b';
const endpoint = process.env.OLLAMA_URL || 'http://127.0.0.1:11434';
const system = 'You compose interfaces in OpenUI Lang. Output only one line, using this exact syntax example: root = Desk(TwinSkies("Study these clouds"), PredictionPad("Choose a cloud")). Replace the component names and text as the user requests. No named arguments. TwinSkies(caption) compares two town skylines; StreetScene(caption) renders one street; PredictionPad(title) collects a prediction; StreetControls(title) compares shadows. Each child takes exactly one double-quoted string. Write simple short captions in English.';
const tasks = {
 tabletop: ['Make an eclipse prediction experiment. Use TwinSkies then PredictionPad as nested calls in Desk. The sky caption should invite comparing the two skies in eight words or fewer. The controls title should say Make a prediction.', 'TwinSkies', 'PredictionPad'],
 street: ['Make the answer surface after a child predicts an eclipse. Use StreetScene then StreetControls as nested calls in Desk. The caption should invite moving the Moon through the sky in eight words or fewer. The title should say Explore the shadow.', 'StreetScene', 'StreetControls']
};
await fs.mkdir('captures',{recursive:true});
for (const [mode,[prompt,first,second]] of Object.entries(tasks)) {
 const request = {model,system,prompt,stream:false,options:{temperature:0,seed:42,num_predict:150}};
 const res=await fetch(endpoint+'/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(request)});
 if (!res.ok) throw Error(await res.text());
 const body=await res.json();
 const pattern = new RegExp('^root\\s*=\\s*Desk\\(\\s*'+first+'\\(\\s*"[^"\\n]+"\\s*\\)\\s*,\\s*'+second+'\\(\\s*"[^"\\n]+"\\s*\\)\\s*\\)$');
 const program=body.response.trim().replace(/\.$/,''); // Trim a common prose terminator; preserve raw response below.
 if (!pattern.test(program)) throw Error('Invalid capture: '+body.response);
 await fs.writeFile('captures/'+mode+'.json',JSON.stringify({request,model:body.model,generatedAt:body.created_at,response:body.response,program},null,2)+'\n');
 console.log(mode,body.response);
}