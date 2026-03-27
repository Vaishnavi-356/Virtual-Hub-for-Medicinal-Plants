var BASE_URL = 'http://localhost:5000/api';
function request(endpoint,options){
  options=options||{};
  return fetch(BASE_URL+endpoint,{
    headers:Object.assign({'Content-Type':'application/json'},options.headers||{}),
    method:options.method||'GET',body:options.body||undefined
  }).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();});
}
function searchPlants(q,f){f=f||{};var p=new URLSearchParams(Object.assign({q:q||''},f));return request('/plants/search?'+p);}
function getAllPlants(p,l){return request('/plants?page='+(p||1)+'&limit='+(l||12));}
function getPlantById(id){return request('/plants/'+id);}
function searchByImage(b){return request('/plants/image-search',{method:'POST',body:JSON.stringify({image:b})});}
function scanPlant(b){return request('/plants/scan',{method:'POST',body:JSON.stringify({image:b})});}