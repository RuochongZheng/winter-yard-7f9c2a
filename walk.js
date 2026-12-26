(()=>{
'use strict';
const $=id=>document.getElementById(id),clamp=(a,l,h)=>Math.max(l,Math.min(h,a)),rad=Math.PI/180;
// World coordinates follow the Blender file. Z points up, +Y leads into the house.
const canvas=$('world'), gl=canvas.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:false,depth:true,powerPreference:'low-power'});
const RAW=[[[1,"north",110,426,[-5.94,-0.0191,0,0,0],[15.299999,0.0106,2.74,1,1],772,181],[2,"east",64,234,[5.5009,-12.28,0,0,0],[0.0106,11.309999,2.42,1,1],459,103],[3,"south",80,288,[-5.96,-12.2515,0,0,0],[15.25,0.0106,2.6,1,1],552,126],[3,"west",4,6,[-5.7115,-12.26,0,0,0],[0.00001,12.26,2.22,1,1],47,19],[1,"",8872,46788,[-5.95,-0.623264,-0.05,0,0],[15.31,5.483264,3.825,1,1],44015,17034],[1,"wood",24,36,[-5.98,-0.061,2.615,-4.688082,1.504991],[15.379999,0.122,0.03,10.462585,0.161162],137,29],[1,"inside",24,36,[-5.94,0.01,-0.07,-1.303354,-0.036404],[15.300001,4.849999,0.17,2.332317,1.063596],99,29],[1,"cupboard",42,60,[2.43,0,0.1,-0.055046,0],[0.242,4.86,3.675,1.114679,0.972222],315,37],[1,"store",42,60,[9.108,0,0.1,-0.059633,0],[0.242001,4.86,3.675,1.114679,0.972222],316,37],[1,"front",104,180,[2.66,0.238,0.1,0,0],[6.46,0.012,2.653,1,0.989925],537,82],[1,"back",24,36,[2.66,4.602,0.1,0,0],[6.46,0.028,2.655,1,0.990672],99,29],[1,"door",4,6,[3.105,0.218,0.11,0,0],[0.057,0.99,1.98,1,1],51,19],[2,"",914,2487,[5.28,-12.48,-0.07,-2.917431,-0.029101],[4.02,11.51,3.37,3.770658,0.874142],4770,906],[2,"wood",398,960,[5.375171,-12.32,0.894218,-2.685841,0.024057],[0.302329,11.389999,1.430782,7.7483,1.718052],3446,337],[3,"",8114,15726,[-40,-52,-0.49,0,0],[80,88,4.819961,1,1],50955,5768],[3,"wood",480,1284,[-12.217,-15.896,0.005,-4.230264,-0.678324],[21.547001,20.160999,2.927501,10.428572,3.368587],3977,457],[3,"garden",24,36,[-5.76,-12.26,-0.125,0,0],[11.29,12.275,0.125,1,1],99,29],[10,"",1328,6138,[2.659202,1.685697,0.22747,0,0],[3.275798,1.788303,2.983051,1,1],6729,2307],[10,"wood",96,324,[2.684,3.227,1.961,1.513562,0.847752],[0.056,0.166,0.17,0.115646,0.219287],1105,131],[11,"",147,636,[2.688367,4.517001,0.849963,0,0],[3.213248,0.08398,1.780067,1,1],1295,249],[11,"left",471,2814,[3.341009,4.543365,1.064891,0,0],[0.327722,0.033557,1.570128,1,1],5643,1105],[11,"wood",288,540,[3.341246,4.547627,2.212059,2.420793,3.004069],[1.521678,0.02589,0.429941,1.803309,4.876118],2470,197],[11,"pines",471,2814,[3.674682,4.543233,1.064912,0,0],[0.890619,0.035231,1.570121,1,1],5366,1059],[11,"right",471,2814,[4.501596,4.492343,1.070931,0,0],[0.411404,0.08596,1.195069,1,1],5738,1091],[12,"joinery",320,480,[2.7325,3.9855,0.25,0.003462,0.004126],[2.815,0.6075,0.859,0.961825,0.817186],2518,177],[12,"wood",1588,5940,[2.7325,3.9855,0.097,-0.405535,-1.225197],[2.815,0.6075,1.012,2.930095,4.128258],16507,2117],[12,"",3027,16884,[2.736548,4.014347,0.312,0,0],[2.8114,0.575962,0.972,1,1],22745,6337],[12,"bird1",4,6,[2.866,4.045,0.327,0,0],[0.324,0.00001,0.514,1,1],47,19],[12,"bird2",4,6,[3.26,4.045,0.327,0,0],[0.324,0.00001,0.514,1,1],47,19],[12,"bird3",4,6,[4.696,4.045,0.327,0,0],[0.324,0.00001,0.514,1,1],47,19],[12,"bird4",4,6,[5.09,4.045,0.327,0,0],[0.324,0.00001,0.514,1,1],47,19],[13,"joinery",648,972,[3.682,3.164,0.096611,0.003327,0.602844],[1.918243,0.994,0.782889,0.990016,0.366622],5429,341],[13,"wood",1687,3780,[3.6665,3.164,0.096611,-0.173295,-0.494503],[1.933743,0.994,0.80346,2.283984,2.369751],16027,1416],[13,"table",16,54,[3.669429,3.261929,0.898773,0,0],[0.929142,0.788142,0.004227,1,1],203,36],[13,"",1007,4746,[3.288018,3.580745,0.1,0,0],[2.474964,0.324695,0.862,1,1],6806,1802],[14,"",2173,11133,[2.6485,0.3345,0.1,0,0],[0.6275,3.6,1.8975,1,1],16292,4065],[14,"label",4,6,[3.273,3.848,1.672,0,0],[0.00001,0.056,0.171,1,1],47,19],[14,"joinery",164,246,[2.673,0.3345,0.1,0.003328,0.00426],[0.5295,2.8615,1.5305,0.949887,0.984021],1236,99],[14,"tiger",4,6,[3.072,1.791,0.103,0,0],[0.00001,0.357,0.347,1,1],47,19],[15,"joinery",648,972,[5.148253,0.226314,0.095,0.003198,0.004126],[3.308747,3.078686,0.792,0.989568,0.975106],5031,341],[15,"wood",767,1428,[5.148253,0.226314,0.095,-0.453994,0.020669],[3.801297,4.351554,1.83006,8.376978,13.577055],7627,505],[15,"",7063,38532,[2.811169,0.257,0.082744,0,0],[6.247467,4.296679,2.879431,1,1],53400,14474],[4,"",416,2352,[-1.232088,0.707813,0.097765,0,0],[1.145176,1.597374,0.808235,0.00001,0.00001],2879,849],[5,"",6450,34395,[-5.721973,-11.99599,-0.007309,0,0],[12.702955,11.92849,2.26293,1,1],41756,12784],[5,"wood",624,1188,[2.601001,-12.217786,0.009,-7.482609,-14.765903],[5.511999,5.195786,1.695846,9.535078,23.812153],4749,420],[6,"",6485,23766,[3.513058,-3.529327,-0.001,0,0],[0.878586,1.694614,1.263163,1,1],45176,8380],[7,"",8759,29382,[5.732084,-3.582,-0.007799,0,0],[2.330917,2.359859,1.963801,1,1],54094,10135],[7,"wood",384,720,[6.260203,-1.694868,0.019698,0.656766,-2.203434],[0.99052,0.295736,1.923604,5.278941,13.345425],3447,257],[201,"",4615,6594,[2.71586,-14.687257,-0.059188,0,0],[5.146235,5.62398,9.112177,0.00001,0.00001],33268,2257],[202,"",4621,6594,[-8.415223,-12.785347,-0.056008,0,0],[5.90544,4.327409,8.472117,0.00001,0.00001],33281,2258],[203,"",4592,6588,[-15.189386,-9.819351,-0.06174,0,0],[11.75943,10.51931,9.509564,0.00001,0.00001],32460,2272],[204,"",4592,6594,[3.686657,1.146863,-0.059832,0,0],[10.038489,9.56979,9.639331,0.00001,0.00001],32530,2259],[205,"",4564,6594,[-7.352103,0.31362,-0.056617,0,0],[8.417622,9.864974,9.257767,0.00001,0.00001],32122,2295],[206,"",4622,6594,[4.564736,-20.837973,-0.056589,0,0],[7.060847,4.881725,10.819818,0.00001,0.00001],32785,2254],[20,"",2200,10524,[-16,-22.135,-0.033,0,0],[32,4.918499,2.303,0.00001,0.00001],13077,3988],[21,"",42504,57807,[-5.768281,-12.082817,-0.01,0,0],[11.177999,12.044043,2.862023,1,1],246565,19603],[210,"",22806,61485,[-5.615225,-10.521306,0.051,0,0],[4.633896,10.288516,0.192469,0.00001,0.00001],183131,20535],[22,"",11810,68772,[-2.457189,-10.756,0.064,0,0],[1.144976,8.044,1.585,1,1],91403,26259],[30,"",6527,32676,[-0.222908,-3.401739,0.004264,0,0],[0.428695,0.512518,1.521134,1,1],53530,12140],[31,"",5592,30813,[-2.605547,-2.45813,0.111468,0,0],[0.925695,0.667652,1.726086,1,1],44841,11349],[31,"wood",176,1044,[-2.639914,-2.225612,0.935227,0,0],[0.131314,0.203521,0.326922,1,1],2200,406],[32,"",6947,36984,[3.209067,2.528913,0.103481,0,0],[0.949866,0.636779,1.740191,1,1],55638,13668],[81,"",24411,45429,[-6.093089,-0.168627,2.672612,0,0],[15.606408,5.197303,1.266334,1,1],172049,17160],[81,"wood",108,264,[-6.085,-0.117,2.6685,-4.242632,0.373827],[15.59,5.094,0.089,10.623379,0.208036],889,105],[84,"",2565,10002,[-10.014999,-14.275,2.546236,0,0],[19.479099,18.880077,1.851568,1,1],15335,3710],[82,"",15137,28563,[5.351181,-12.414041,2.367714,0,0],[4.117809,11.589564,1.078363,1,1],108029,10803],[82,"wood",108,264,[5.403,-12.405,2.3635,-3.002924,0.036842],[4.014,11.58,0.089,8.430212,0.885318],902,105],[83,"",19723,37965,[-6.118679,-16.228798,2.55301,0,0],[15.559013,4.137787,1.126141,1,1],141334,14205],[83,"wood",108,264,[-6.105,-16.177,2.5485,-4.252079,1.534409],[15.540001,4.033999,0.089,11.050432,0.170328],911,105],[84,"wood",548,2340,[2.639417,0.117172,2.562824,0,0],[6.521253,4.60437,1.220604,1,1],5268,853],[41,"step0",1298,2418,[-0.615,-0.243078,-0.006,0,-0.01],[1.23,0.484078,0.093,1,0.956667],11985,1191],[41,"step1",1207,2214,[3.08,-0.242921,-0.006,0,-0.01],[1.12,0.483921,0.108299,1,0.981667],11221,1082],[41,"",3742,21366,[2.824,-0.598489,2.1945,0,0],[1.625,0.590489,0.352,0.00001,0.00001],24965,7942],[50,"",6435,33246,[2.746418,2.1605,0.525,0,0],[0.486582,1.041,1.349,1,1],49103,12832],[501,"",4,6,[3.1804,2.205,1.006,0,0],[0.00001,0.432,0.871,1,1],47,19],[51,"",679,2136,[3.1615,2.685,0.9695,0,0],[0.081554,0.512,0.942,1,1],4198,823],[511,"",4,6,[3.1804,2.725,1.006,0,0],[0.00001,0.432,0.871,1,1],47,19],[52,"sack",3395,20358,[2.661282,1.951,1.703328,0,0],[0.747245,0.747824,0.361484,1,0.996],34899,7725],[52,"",2784,10611,[2.8141,1.782651,0.101,0,0],[0.593516,0.859109,1.745617,1,1],19032,4059]],[[40,"",8390,42699,[2.8305,3.166489,0.233062,0,0],[2.6889,0.989022,0.746815,1,1],51588,15830],[40,"wood",175,720,[3.717843,3.258141,0.855167,0,0],[0.713075,0.001367,0.044724,1,1],1735,277],[410,"",4756,6444,[-5.694288,-12.18807,-0.002107,0,0],[11.197573,12.17742,0.012283,0.00001,0.00001],35516,2737],[42,"",5184,29871,[3.964839,1.84577,0.847918,0,0],[5.142193,1.884921,0.49933,1,1],34627,11294],[53,"",4824,20682,[2.98782,3.474938,0.904,0,0],[2.30436,0.975062,0.488,1,1],32399,7756],[53,"wood",365,1728,[3.6284,4.1434,1.1544,0,0],[0.2712,0.271199,0.0032,1,1],2874,667],[54,"",3964,11670,[3.812413,3.910057,0.946343,0,0],[0.234317,0.436059,0.311455,1,1],34533,4198],[55,"",4334,17262,[-0.579522,-0.62516,0.011023,0,0],[6.009691,0.93716,2.509277,1,1],30692,5866],[56,"",8971,33441,[3.541559,-3.547237,-0.002228,0,0],[0.858383,1.664346,1.068468,1,1],67882,12274],[57,"",1389,2793,[7.0843,0.0453,1.1285,0,0],[1.0514,0.1307,0.9805,1,1],7503,966],[59,"",2034,11166,[2.748783,2.227267,0.981,0,0],[0.380567,0.411163,1.101143,1,1],16871,4344]]];
RAW.push(...[[[81,"",51073,106782,[-6.093089,-0.168627,2.672612,0,0],[15.606408,5.197303,1.266334,1,1],310173,37361],[82,"",30995,66831,[5.351181,-12.414041,2.367714,0,0],[4.117809,11.589564,1.078363,1,1],192209,23602],[83,"",41587,89526,[-6.118679,-16.228798,2.55301,0,0],[15.559013,4.137787,1.126141,1,1],255883,31445]],[[50,"",20890,105300,[2.746418,2.1605,0.525,0,0],[0.486582,1.041,1.349,1,1],140996,37474],[52,"",7829,33582,[2.8141,1.782651,0.101,0,0],[0.593516,0.859109,1.745617,1,1],47583,12730]]]);
const floorQ=1.55;
const vec=(x,y,z)=>[x,y,z],cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>{let n=Math.hypot(...a);return a.map(x=>x/n)};
const sun=unit([-10,-6.95,5.29]),sr=unit(cross([0,0,1],sun)),su=cross(sun,sr),up=[0,0,1];
const common=`#version 300 es
precision highp float;
layout(location=0)in vec3 pt;
layout(location=1)in vec2 uvIn;
layout(location=2)in vec3 norIn;
layout(location=3)in vec3 colorIn;
layout(location=4)in vec4 matIn;
uniform vec3 minimum,scaleP,lightR,lightU,lightD;
uniform vec4 tile;
vec3 sunMap(vec3 p){
 vec3 d=p-vec3(0.,-5.5,1.3);
 return vec3(dot(d,lightR)/12.8,dot(d,lightU)/10.3,-dot(d,lightD)/24.);
}
`;
const shadowVS=common+`void main(){gl_Position=vec4(sunMap(minimum+scaleP*pt),1.); }`;
const shadowFS=`#version 300 es
precision highp float;
void main(){}`;
const modelVS=common+`
uniform vec3 eye,side,top,forward;
uniform float swing;
uniform vec2 lens;
out vec3 p,n,base;
out vec2 uv;
flat out vec3 props;
void main(){
 p=minimum+scaleP*pt;n=norIn;base=colorIn;uv=tile.xy+tile.zw*uvIn;props=matIn.xyz;
 if(swing>0.){
   float a=cos(swing),b=sin(swing);mat2 r=mat2(a,b,-b,a);
   vec2 c=vec2(3.195,3.197);p.xy=r*(p.xy-c)+c;n.xy=r*n.xy;
 }
 vec3 v=p-eye;float d=dot(v,forward);
 gl_Position=vec4(dot(v,side)/lens.x,dot(v,top)/lens.y,1.00081*d-.05402,d);
}
`;
const modelFS=`#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 p,n,base;
in vec2 uv;
flat in vec3 props;
uniform vec3 eye,lightR,lightU,lightD;
uniform sampler2D paint,noiseTex,interiorEnv,yardEnv;
uniform sampler2DShadow shadowTex;
uniform float exposure,hasTex,shadowPx;
out vec4 color;
float fleck(vec2 v){return texture(noiseTex,v/256.).r-.5;}
vec3 display(vec3 q){
 vec3 c=max(q,vec3(0.));
 return min(c,vec3(.78))+.22*(1.-exp(-max(c-.78,vec3(0.))*4.54));
}
float direct(vec3 pos,vec3 normal){
 vec3 d=pos-vec3(0.,-5.5,1.3)+normal*.005;
 vec3 a=vec3(dot(d,lightR)/12.8,dot(d,lightU)/10.3,-dot(d,lightD)/24.)*.5+.5;
 if(max(abs(a.x-.5),abs(a.y-.5))>.498)return 1.;
 a.z-=.00027;
 vec2 o=vec2(shadowPx,shadowPx*.57);
 return texture(shadowTex,a);
}
void main(){
 vec3 V=normalize(eye-p);
 vec3 N=normalize(n+vec3(.00001));
 if(dot(N,V)<0.)N=-N;
 float id=floor(props.x*255.+.5);
 float m=props.z,rough=props.y;
 float indoors=smoothstep(-.07,.28,p.y)*smoothstep(2.55,2.73,p.x)*(1.-smoothstep(9.10,9.32,p.x))*(1.-smoothstep(4.60,4.88,p.y))*(1.-smoothstep(2.67,2.81,p.z-1.05*max(0.,1.-abs(p.y-2.43)/2.56)));
 vec3 tex=texture(paint,uv).rgb;
 vec2 q=p.xy+vec2(.297,.811)*p.z;
 float grain=fleck(q*412.);
 if(id==1.||id==2.||id==3.){
   if(id==3. && (p.x<2.6||p.y<.175||p.x>9.14))tex=mix(vec3(.161,.157,.157),vec3(.375,.37,.359),indoors)+.09*fleck(q*5.)+.03*grain;
   float a=id==1.?mix(1.,1.54,exposure):mix(.484,1.,exposure);
   if(id==3. && p.x<2.6)a=.88+.56*exposure;
   color=vec4(display(tex*a),1.);return;
 }
 if(id==10.){
   // Band-limit the weave as the viewer steps away from the cupboard.
   vec2 st=uv*vec2(177.,357.);
   vec2 visible=1.-smoothstep(vec2(.19),vec2(.61),fwidth(st));
   vec2 wave=.5+.5*visible*cos(6.2831853*st);
   float mesh=max(wave.x,wave.y),angle=1.-abs(dot(N,V));
   vec3 cloth=vec3(.406,.396,.409)+mesh*.035+.065*angle+.05*grain;
   color=vec4(cloth*mix(.53,1.,exposure),.425+.48*mesh+.11*angle);return;
 }
 if(id==11.){
   vec3 detail=tex*.90+base*.085;
   detail*=1.+grain*.053;
   color=vec4(display(detail*mix(.47,1.055,exposure)),1.);return;
 }
 vec3 C=base;
 float sm=fleck(q*78.),mid=fleck(q*13.),large=fleck(q*3.);
 float cloud=grain*.052+sm*.082+mid*.096+large*.071;
 if(id==4.||id==13.) C=tex*(1.-.088*indoors);
 if(id==13.){
  vec2 net=uv*vec2(372.,143.);
  vec2 weave=cos(6.2831853*net)*(1.-smoothstep(vec2(.16),vec2(.56),fwidth(net)));
  C*=1.075+.06*weave.x*weave.y;
 }
 if(id==5.){
   float wood=hasTex>.5?tex.r-.44:fleck(vec2(11.*p.x+6.*p.y,81.*p.z+.68*large))*.178;
   C*=1.+wood*.57+cloud;
 }else if(id==6.) C*=1.+cloud*1.84;
 else if(id==7.) C*=1.+cloud*.68;
 else if(id==9.) C*=1.+cloud*1.5;
 else if(id==12.) C*=.92+cloud*.38;
 else C*=1.+cloud*.62;
 float NdotL=max(0.,dot(N,lightD)),lit=direct(p,N);
 float roof=step(2.61,p.z)*step(2.73+.99*max(0.,1.-abs(p.y-2.43)/2.57),p.z)*step(-.17,p.y);
 float shed=step(5.5,p.x)*step(p.y,-.92)*step(-12.26,p.y)*step(p.z,2.435);
 float gateway=step(p.y,-12.25)*step(-16.05,p.y)*step(p.z,2.62);
 float interior=clamp(max(max(shed,gateway),step(.031,p.y)*step(p.y,4.79)*step(p.x,2.58)*step(p.z,2.74)),0.,1.);
 float facing=clamp(.5+.5*N.z,0.,1.);
 float floorShade=.68+.32*smoothstep(0.,.40,p.z-.10*indoors);
 vec3 sky=mix(vec3(.346,.314,.279),vec3(.699,.793,.922),facing)*floorShade;
 sky*=mix(1.,.378,interior);
 vec3 inward=normalize(vec3(3.64,.1,1.76)-p+.0001),windowLight=normalize(vec3(7.62,.15,1.75)-p+.0001);
 float day=.115*max(0.,dot(N,inward))+.14*max(0.,dot(N,windowLight));
 float loc=.258+.096*facing+day+.06*(1.-smoothstep(.1,2.,p.y));
 vec3 room=vec3(1.066,1.01,.944)*loc*floorShade;
 vec3 ambient=mix(sky,room,indoors);
 float daylight=NdotL*lit;
 vec3 light=sqrt(ambient*ambient+vec3(1.35,1.025,.758)*daylight);
 float facingV=clamp(dot(V,N),0.,1.);
 float fres=pow(1.-facingV,3.);
 float shine=pow(max(0.,dot(reflect(-lightD,N),V)),mix(93.,6.,rough))*lit;
 vec3 R=reflect(-V,N);
 vec3 env=mix(vec3(.16,.14,.107),vec3(.68,.74,.81),.5+.5*R.z);
 float glint=pow(max(0.,dot(R,inward)),15.)+pow(max(0.,dot(R,windowLight)),11.);
 env=mix(env,.39*env+.4*glint,indoors);
 vec3 col=C*light + env*(m*.19+fres*(1.-rough)*.23)+vec3(1.,.87,.68)*shine*(.46*m+.18)*(1.-rough);
 if(id==12.){
   vec2 e=vec2(atan(R.x,R.y)*.159155+.5,asin(clamp(R.z,-1.,1.))*.3183099+.5);
   vec3 mirror=mix(textureLod(yardEnv,e,rough*13.).rgb,textureLod(interiorEnv,e,rough*12.).rgb,indoors);
   vec3 refl=(mirror*.89+.051)*mix(vec3(1.),vec3(1.05,.999,.93),indoors);
   col=col*.27+refl*(.62+.16*fres)*mix(1.,.7,indoors)+.14*glint*indoors+.265*shine;
   col+=grain*.024;
 }
 if(id==7.)col+=.039*fres;
 if(p.x<3.161 && p.x>2.70 && p.y>2.171 && p.y<3.195 && p.z>.969 && p.z<1.918){
   float depth=clamp((3.16-p.x)*3.2,0.,1.);
   float shelf=fract((p.z-.968)/.310);
   col*=(1.-.386*depth)*(.87+.13*smoothstep(0.,.26,shelf))*(.99-.108*smoothstep(.73,1.,shelf));
 }
 if(id==8.)col=vec3(.65,.61,.513);
 col*=mix(1.,mix(1.52,1.72,indoors),exposure);
 color=vec4(display(col),1.);
}`;
const fullVS=`#version 300 es
precision highp float;
out vec2 xy;
void main(){xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(xy*2.-1.,0.,1.);}`;
const skyFS=`#version 300 es
precision highp float;
in vec2 xy;
uniform vec2 lens;
uniform vec3 top,forward;
uniform float exposure;
out vec4 color;
void main(){
 vec2 r=2.*xy-1.;
 float h=(forward.z+top.z*lens.y*r.y)/length(vec3(r*lens,1.));
 vec3 c=mix(vec3(.944,.932,.909),vec3(.514,.652,.821),smoothstep(-.15,.93,h))*mix(1.,1.25,exposure);
 color=vec4(c,1.);
}`;
const postFS=`#version 300 es
precision highp float;
in vec2 xy;
uniform sampler2D pic,depthTex;
uniform vec2 px,lens;
uniform vec3 top,forward;
uniform float exposure;
out vec4 color;
float Z(vec2 u){return .02701/(1.000405-texture(depthTex,u).r);}
void main(){
 vec2 r=2.*xy-1.;
 vec3 c=texture(pic,xy).rgb;
 float z=Z(xy);
 if(z<=58.){
  vec3 a=texture(pic,xy+vec2(px.x,0.)).rgb,b=texture(pic,xy-vec2(px.x,0.)).rgb;
  vec3 e=texture(pic,xy+vec2(0.,px.y)).rgb,f=texture(pic,xy-vec2(0.,px.y)).rgb;
  // Smooth along the edge, preserving narrow lines and mortar joints.
  float dx=length(a-b),dy=length(e-f);
  vec3 mid=mix((a+b)*.5,(e+f)*.5,smoothstep(-.12,.12,dx-dy));
  c=mix(c,mid,clamp(length(a-b)+length(e-f)-.18,0.,.36));
  float occ=0.;
  float phase=6.2831853*fract(.75487766*gl_FragCoord.x+.56984029*gl_FragCoord.y);vec2 v=vec2(cos(phase),sin(phase));
  for(int i=0;i<3;i++){
    float k=(float(i)+.75)/3.;
    vec2 dx=v*(.041*k/max(z,.5))/lens;
    float a1=z-Z(xy+dx),a2=z-Z(xy-dx);
    float w=.019*k+.0018*z;
    float h1=clamp(a1/w,-1.,1.)*(1.-smoothstep(.10,.48,abs(a1)));
    float h2=clamp(a2/w,-1.,1.)*(1.-smoothstep(.10,.48,abs(a2)));
    occ+=max(h1+h2-.12,0.);
    v=mat2(.506,.863,-.863,.506)*v;
  }
  c*=1.-min(.28,occ*.063);
 }
 c*=1.-.052*dot(r,r);
 color=vec4(c,1.);
}`;
function makeProgram(v,f){
 const p=gl.createProgram();
 for(const [t,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
  const sh=gl.createShader(t);gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  gl.attachShader(p,sh);
 }
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}
 return {p,u};
}
let skyProg,aaFbo,aaCol,aaZ;
let W=0,H=0,SS=0,litProg,postProg,sunProg,shadow,sceneFbo,rgb,depth,vao,model,objects=[],quality=floorQ,dirty=true;
const texMap={};
const bindTex=(i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)};
const filter=(p,v)=>gl.texParameteri(gl.TEXTURE_2D,p,v);
function newTex(smooth,repeat=false){
 const t=gl.createTexture();bindTex(0,t);
 filter(gl.TEXTURE_MIN_FILTER,smooth?gl.LINEAR:gl.NEAREST);filter(gl.TEXTURE_MAG_FILTER,smooth?gl.LINEAR:gl.NEAREST);
 filter(gl.TEXTURE_WRAP_S,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE);filter(gl.TEXTURE_WRAP_T,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE);return t
}
function attachment(w,h,isZ,linear){
 const t=newTex(linear);gl.texImage2D(gl.TEXTURE_2D,0,isZ?gl.DEPTH_COMPONENT24:gl.RGBA8,w,h,0,isZ?gl.DEPTH_COMPONENT:gl.RGBA,isZ?gl.UNSIGNED_INT:gl.UNSIGNED_BYTE,null);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,isZ?gl.DEPTH_ATTACHMENT:gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
 return t
}
function checkFbo(){if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('FBO')}
const connection=navigator.connection,lowDevice=(navigator.deviceMemory||6)<=2||(navigator.hardwareConcurrency||6)<4;
let constrained=false;
const slow=()=>constrained||connection&&(connection.saveData||/2g|3g/.test(connection.effectiveType)||connection.downlink<1.5);
const hd=$('hd'),explicit=new URLSearchParams(location.search).get('hd');
let high=explicit==='1'||(explicit!=='0'&&!lowDevice&&!slow()),manual=explicit==='1',rest=false,activity=0,lag=0,fast=0,moveCap=lowDevice||explicit==="0"?270000:460000;
const fine={},fineMesh=[],seen=new Set(),visible=new Set(),aniso=gl&&gl.getExtension('EXT_texture_filter_anisotropic');
function label(){
 hd.textContent=high?'切流畅':'切高清';hd.setAttribute('aria-pressed',String(high));
 hd.title=high?'切换到流畅':'切换到高清'
}
label();
hd.onclick=()=>{
 high=!high;manual=true;rest=false;activity=performance.now();moveCap=high&&!lowDevice?460000:270000;label();resize();dirty=true;
 toast(high?'高清 · 逐步加载细节':'流畅 · 节省流量')
};
function adjust(t,dt){
 const moving=!!(target||looking||walking!==null||keys.size||joy.x||joy.y||vx||vy||door!==wantDoor);
 if(moving){
  activity=t;
  lag=dt>.042?lag+1:Math.max(0,lag-1);
  fast=dt<.025?fast+1:0;
  if(high&&fast>120&&moveCap<300000&&!lowDevice&&explicit!=="0"){moveCap=370000;fast=0;resize()}
  if(lag>=5&&moveCap>230000){moveCap=215000;resize()}
 }
 const idle=high&&!moving&&t-activity>1000;
 if(idle!==rest){rest=idle;resize()}
}
async function settle(){
 while(live&&!failed&&high&&(!rest||document.hidden||target||looking||walking!==null))await new Promise(r=>setTimeout(r,230));
 if(!live||failed||!high)throw Error('paused')
}
async function improve(key){
 const mesh=key==='tiles'||key==='cabinet',i=key==='tiles'?2:3;
 const control=new AbortController(),timeout=setTimeout(()=>control.abort(),12000);
 try{
  const response=await fetch('detail/'+(mesh?(i-2)+'.bin':key+'.webp'),{signal:control.signal,priority:'low'});
  if(!response.ok)throw Error('detail');
  if(mesh){
   const bytes=new Uint8Array(await response.arrayBuffer());
   if(bytes.length!==RAW[i].reduce((n,a)=>n+a[6]+a[7],0))throw Error('size');
   await settle();unpack(i,bytes)
  }else{
   const url=URL.createObjectURL(await response.blob()),im=new Image();
   try{
    await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=url});
    await settle();if(failed||im.width>gl.getParameter(gl.MAX_TEXTURE_SIZE))return;
    const texture=newTex(true,key==='wood');
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
    gl.generateMipmap(gl.TEXTURE_2D);filter(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    if(gl.getError()){gl.deleteTexture(texture);return}
    fine[key]=texture
   }finally{URL.revokeObjectURL(url);im.src=''}
  }
  dirty=true;canvas.dataset.details=Object.keys(fine).length+'+'+fineMesh.length
 }finally{clearTimeout(timeout)}
}
async function stream(){
 if(failed)return;
 if(live&&rest&&high&&!document.hidden&&!slow()&&!lowDevice){
  const room=pose.y>0&&pose.x>2.5;
  const order=room?['inside','pines','table','cupboard','cabinet','wood','joinery','store','front','back']:['north','tiles','east','wood','door','left','right','garden','west','south','front','back'];
  if(!room&&pose.y < -3 && Math.abs(pose.yaw)<.75)order.splice(7);
  const key=order.find(k=>!seen.has(k)&&(visible.has(k)||k==='tiles'&&visible.has('north')||k==='cabinet'&&visible.has('cupboard')));
  if(key){seen.add(key);const begin=performance.now();try{await improve(key)}catch(e){if(e.message==="paused")seen.delete(key)}if(performance.now()-begin>4500)constrained=true}
 }
 setTimeout(stream,slow()?1550:target?450:200)
}

let texW=0,texH=0;function resize(){
 const cap=rest?(lowDevice?820000:2400000):moveCap;
 const ratio=!high?quality:rest?Math.max(1.35,devicePixelRatio||1):Math.max(1.08,devicePixelRatio||1);

 let d=Math.min(ratio,3,Math.sqrt(cap/innerWidth/innerHeight));
 if(W===Math.round(innerWidth*d)&&H===Math.round(innerHeight*d)&&(!rest||rgb&&texW===W&&texH===H))return;
 W=canvas.width=Math.max(1,Math.round(innerWidth*d));H=canvas.height=Math.max(1,Math.round(innerHeight*d));
 dirty=true;
 if(!rest)return;
 gl.bindFramebuffer(gl.FRAMEBUFFER,sceneFbo);
 if(rgb&&texW===W&&texH===H){gl.bindFramebuffer(gl.FRAMEBUFFER,null);return}
 texW=W;texH=H;
 if(rgb){gl.deleteTexture(rgb);gl.deleteTexture(depth)}
 rgb=attachment(W,H,false,true);depth=attachment(W,H,true,false);checkFbo();
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);dirty=true
}
function configure(o,P){
 const {u}=P;
 gl.uniform3fv(u.minimum,o.low);gl.uniform3fv(u.scaleP,o.span);if(u.tile)gl.uniform4fv(u.tile,o.uv);
 if(u.swing)gl.uniform1f(u.swing,(o.g===51||o.g===511)?rampAt(door)*1.3962634:0);
 gl.bindVertexArray(o.vao);gl.drawElements(gl.TRIANGLES,o.count,gl.UNSIGNED_SHORT,0)
}
function use(P){
 gl.useProgram(P.p);let u=P.u;gl.uniform3fv(u.lightD,sun);gl.uniform3fv(u.lightR,sr);gl.uniform3fv(u.lightU,su)
}
function makeShadow(){
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);
 SS=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),1280);
 shadow=attachment(SS,SS,true,true);filter(gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);filter(gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
 gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);checkFbo();
 gl.viewport(0,0,SS,SS);gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.1,2.);
 use(sunProg);gl.bindVertexArray(vao);
 for(let o of objects){if(o.g===32||o.g===410||o.g===40||o.g===51||o.g===501||o.g===511)continue;configure(o,sunProg)}
 gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);
}
async function get(path){
 for(let i=0;i<2;i++){
  try{const r=await fetch(path+'?v=walk3',{cache:i?'reload':'default'});if(r.ok)return new Uint8Array(await r.arrayBuffer())}catch{}
 }
 throw Error('网络或资源加载失败')
}
function unpack(i,bytes){
 let at=0,added=[];
 for(const [g,name,n,count,l,s,a,b] of RAW[i]){
  if(n>65535||at+a+b>bytes.length)throw Error('size');
  const verts=new Uint8Array(n*20),indices=new Uint8Array(count*2);
  MeshoptDecoder.decodeVertexBuffer(verts,n,20,bytes.subarray(at,at+a));at+=a;
  MeshoptDecoder.decodeIndexBuffer(indices,count,2,bytes.subarray(at,at+b));at+=b;
  const v=gl.createVertexArray();gl.bindVertexArray(v);
  for(const [kind,data]of [[gl.ARRAY_BUFFER,verts],[gl.ELEMENT_ARRAY_BUFFER,indices]]){const buf=gl.createBuffer();gl.bindBuffer(kind,buf);gl.bufferData(kind,data,gl.STATIC_DRAW)}
  for(const [j,size,off,t]of [[0,3,0,gl.UNSIGNED_SHORT],[1,2,6,gl.UNSIGNED_SHORT],[2,3,10,gl.BYTE],[3,3,13,gl.UNSIGNED_BYTE],[4,4,16,gl.UNSIGNED_BYTE]]){gl.vertexAttribPointer(j,size,t,true,20,off);gl.enableVertexAttribArray(j)}
  added.push({g,name,vao:v,count,low:l.slice(0,3),span:s.slice(0,3),uv:[l[3],l[4],s[3],s[4]]})
 }
 if(gl.getError())throw Error('gpu');
 (i>1?fineMesh:objects).push(...added);dirty=true
}
async function images(bytes){
 let at=0;
 for(const [key,len] of Object.entries({"back": 30222, "bird1": 6283, "bird2": 6233, "bird3": 4558, "bird4": 3874, "cupboard": 32087, "door": 3979, "east": 32609, "front": 17897, "garden": 108596, "inside": 45522, "interiorEnv": 10181, "joinery": 91117, "label": 915, "left": 4989, "north": 66464, "pines": 10674, "right": 5328, "sack": 5266, "south": 14153, "step0": 7648, "step1": 7675, "store": 38008, "table": 18751, "tiger": 3757, "west": 19182, "wood": 9839, "yardEnv": 7513})){
  const url=URL.createObjectURL(new Blob([bytes.subarray(at,at+len)],{type:'image/jpeg'}));at+=len;
  const im=new Image();
  try{
   await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=url});
   texMap[key]=newTex(true,key==='wood');
   gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
   gl.generateMipmap(gl.TEXTURE_2D);filter(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
  }finally{URL.revokeObjectURL(url);im.src=''}
 }
 texMap['']=newTex(true);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
 texMap.noise=newTex(true,true);let a=new Uint8Array(256*256);let seed=4088;
 for(let i=0;i<a.length;i++){seed=seed*16807%2147483647;a[i]=seed%255}
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,a);gl.generateMipmap(gl.TEXTURE_2D);filter(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
}
function frustum(o,E,planes){
 for(let v of planes){
  let d=0;
  for(let j=0;j<3;j++)d+=v[j]*(o.low[j]-E[j]+(v[j]>0?o.span[j]:0));
  if(d<-.04)return false;
 }
 return true
}
function render(){
 const {x,y,z,yaw,pitch}=pose;
 let E=[x,y,z],side=[Math.cos(yaw),-Math.sin(yaw),0],F=[Math.sin(yaw)*Math.cos(pitch),Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch)],U=cross(side,F);
 let ty=Math.tan(fov*.5*rad)*Math.max(1,Math.min(1.36,Math.sqrt(.94*H/W))),tx=ty*W/H;
 const planes=[F, ...[1,-1].flatMap(sign=>[F.map((v,i)=>v*tx+side[i]*sign),F.map((v,i)=>v*ty+U[i]*sign)])];
 let room=clamp((y+.27)/1.28,0,1)*clamp((x-2.61)/.41,0,1);
 gl.bindFramebuffer(gl.FRAMEBUFFER,rest?sceneFbo:null);gl.viewport(0,0,W,H);gl.clearColor(.67,.78,.87,1);gl.enable(gl.DEPTH_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.disable(gl.DEPTH_TEST);gl.useProgram(skyProg.p);gl.bindVertexArray(null);
 gl.uniform2f(skyProg.u.lens,tx,ty);gl.uniform3fv(skyProg.u.top,U);gl.uniform3fv(skyProg.u.forward,F);gl.uniform1f(skyProg.u.exposure,room);
 gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);
 use(litProg);gl.bindVertexArray(vao);
 let u=litProg.u;
 gl.uniform3fv(u.eye,E);gl.uniform3fv(u.side,side);gl.uniform3fv(u.top,U);gl.uniform3fv(u.forward,F);gl.uniform2f(u.lens,tx,ty);
 gl.uniform1f(u.exposure,room);gl.uniform1i(u.paint,0);gl.uniform1i(u.shadowTex,1);gl.uniform1i(u.noiseTex,2);gl.uniform1f(u.shadowPx,1.38/SS);
 gl.uniform1i(u.interiorEnv,3);gl.uniform1i(u.yardEnv,4);
 bindTex(1,shadow);bindTex(2,texMap.noise);bindTex(3,texMap.interiorEnv);bindTex(4,texMap.yardEnv);
 visible.clear();
 for(let o of rest?objects.concat(fineMesh):objects){
  if(rest&&!o.name&&!fineMesh.includes(o)&&fineMesh.some(m=>m.g===o.g))continue;
  if(o.g===32&&!redSleeve)continue;
  if(o.g===40&&(y<-.1||x>6.7))continue;
  if(!rest&&((y<-.7&&o.low[1]>.4&&o.g>=40&&o.g<80)||(y>.8&&o.g>=81&&o.g<=83)))continue;
  if(o.g===410&&y>.98)continue;
  if(o.g===501||o.g===511)continue;
  if(o.g!==51&&!frustum(o,E,planes))continue;
  visible.add(o.name);bindTex(0,rest&&fine[o.name]||texMap[o.name]);gl.uniform1f(u.hasTex,o.name?1:0);configure(o,litProg)
 }
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
 bindTex(0,texMap['']);gl.uniform1f(u.hasTex,0);
 for(let o of objects)if(o.g===501||o.g===511)configure(o,litProg);
 gl.depthMask(true);gl.disable(gl.BLEND);
 if(!rest){dirty=false;return}
 gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(postProg.p);gl.bindVertexArray(null);
 u=postProg.u;bindTex(0,rgb);bindTex(1,depth);
 gl.uniform1i(u.pic,0);gl.uniform1i(u.depthTex,1);gl.uniform2f(u.px,1/W,1/H);gl.uniform2f(u.lens,tx,ty);gl.uniform3fv(u.top,U);gl.uniform3fv(u.forward,F);gl.uniform1f(u.exposure,room);
 gl.drawArrays(gl.TRIANGLES,0,3);
 dirty=false
}
// The collision plan is in metres, in the same coordinate system as the meshes.
let pose={},redSleeve=true,fov=71;
let door=0,wantDoor=0;
function facingCase(){
 const dx=3.182-pose.x,dy=2.808-pose.y;
 return pose.x>3.215 && pose.y>1.09 && pose.y<3.45 && Math.hypot(dx,dy)<2.21 && (Math.sin(pose.yaw)*dx+Math.cos(pose.yaw)*dy)>.812*Math.hypot(dx,dy) && Math.abs(pose.pitch)<1.12;
}
function swingArea(x,y,r=radius){
 return rect(x,y,3.168,2.647,3.731,3.227,r+.016)
}
const home={x:1.77,y:-6.64,z:1.56,yaw:.275,pitch:-.069};
Object.assign(pose,home);
const solids=[
 [-5.93,-.20,-5.715,5],[-5.97,-12.33,-5.71,-.04],[5.50,-1.02,9.51,-.955],
 [-5.92,-.02,-.575,.246],[.575,-.02,3.12,.25],[4.16,-.02,9.32,.25],
 [-6,4.598,9.4,4.98],[2.417,.23,2.681,4.64],[9.1,.05,9.54,4.83],
 [5.505,-12.34,5.77,-6.71],[5.505,-5.72,5.77,-3.81],[5.505,-1.53,5.77,-.96],
 [5.52,-4.94,9.32,-4.72],[9.1,-12.39,9.4,-.94],
 [-6,-12.51,-3.18,-12.245],[-1.91,-12.51,-.32,-12.245],[1.91,-12.51,3.03,-12.245],[3.98,-12.51,9.5,-12.245],
 [-6,-16.12,9.44,-15.82],[-.56,-16.12,-.32,-12.28],[1.90,-16.12,2.15,-12.28],[9.04,-16.12,9.4,-12.26],[1.79,-15.94,1.92,-14.72],
 [3.065,.211,3.16,1.23],[2.695,1.079,3.01,1.48],[2.71,1.78,3.11,2.16],[2.68,2.096,3.285,3.95],
 [2.67,4,5.57,4.64],[3.64,3.223,4.628,4.112],[3.942,3.118,4.19,3.28],[5.286,3.56,5.61,4.2],
 [5.68,3.81,6.5,4.4],[7.89,1.81,9.18,3.37],[8.18,3.27,9.15,4.65],[7.965,3.98,8.26,4.55],
 [7.01,.296,9.134,1.03],[6.942,1.02,7.99,1.528],[5.183,.248,5.455,.703],[5.78,.627,6.635,.96],[6.09,1.04,6.3,1.36],
 [-1.21,.62,-.776,1.23],[-.56,1.811,-.09,2.316],[4.78,-.36,5.51,0],
 [5.715,-2.061,6.12,-1.224],[6.15,-1.745,7.38,-1.266],[6.38,-3.646,8.11,-2.086],[5.875,-2.37,6.48,-2.187],[5.875,-3.512,6.48,-3.299],
 [6.193,-7.976,8.152,-7.01],[5.04,-8.726,5.503,-8.153],
 [-2.462,-6.51,-2.223,-2.706],[-1.516,-10.781,-1.28,-6.914],
 [-5.408,-.675,-4.558,-.02],[-5.658,-2.523,-5.06,-2.066],[-5.518,-1.79,-5.22,-1.005],
 [-.227,-3.38,.204,-2.914],[-2.385,-2.32,-1.738,-1.85],
 [2.527,-12.25,2.754,-11.884]
];
const disks=[[-4.265,-.549,.264],[-4.245,-8.97,.16],[4.89,-11.38,.23],[-5.225,-10.67,.195],[3.412,3.714,.144],[5.66,3.774,.121],[5.16,-7.13,.215],[-.604,-1.394,.15],[-.51,-2.038,.174]];
const radius=.179;
function rect(x,y,a,b,c,d,r){
 const dx=Math.max(a-x,0,x-c),dy=Math.max(b-y,0,y-d);return dx*dx+dy*dy<r*r
}
function clear(x,y,r=radius){
 if(x< -5.71+r||x>9.1-r||y>4.59-r||y< -15.82+r)return false;
 for(let j=0;j<solids.length;j++){const t=solids[j];if(rect(x,y,t[0],t[1],t[2],t[3],r))return false}
 for(let t of disks)if((x-t[0])**2+(y-t[1])**2<(r+t[2])**2)return false;
 if((door>0||wantDoor)&&swingArea(x,y,r))return false;
 if(redSleeve&&(rect(x,y,3.727,2.54,4.154,3.135,r)||rect(x,y,3.215,2.72,3.84,2.975,r)))return false;
 const a=x-3.993,b=y+2.657,s=.23576,c=.97181,u=a*c+b*s,v=b*c-a*s;
 if(rect(u,v,-.271,-.857,.253,.77,r)||rect(u,v,-.414,.163,.414,.448,r))return false;
 return true
}
function rampAt(n){n=clamp(n,0,1);return n*n*(3-2*n)}
function ground(x,y){
 if(y>-.41 && x<5.535){
  const near=(x>2.99&&x<4.31)||(Math.abs(x)<.711);
  if(y>=.01||near)return .1*rampAt((y+.399)/.377)
 }
 if(x<-.812&&y>-10.67){
  let p=Math.min(Math.abs(y+2.126),Math.abs(y+7.661));
  return rampAt((-.81-x)/.22)*(.04+.061*rampAt((.303-p)/.188))
 }
 if(x>5.5)return .018;
 return y< -12.2?.012:0
}
function move(dx,dy){
 const count=Math.max(1,Math.ceil(Math.hypot(dx,dy)/.034));dx/=count;dy/=count;
 let x=pose.x,y=pose.y;
 for(let i=0;i<count;i++){
  if(clear(x+dx,y+dy)){x+=dx;y+=dy;continue}
  if(clear(x+dx,y))x+=dx;
  if(clear(x,y+dy))y+=dy;
 }
 pose.x=x;pose.y=y;
}
const destinations=[
 {key:'room',title:'去饭桌前',x:4.269,y:1.643,yaw:-.064,pitch:-.187},
 {key:'yard',title:'回院子',...home},
 {key:'window',title:'到窗边',x:6.753,y:2.475,yaw:-1.917,pitch:-.117},
 {key:'garden',title:'看菜畦',x:1.381,y:-4.76,yaw:-1.065,pitch:-.137},
 {key:'case',title:'到纱橱前',x:4.532,y:2.402,yaw:-1.344,pitch:-.209},
 {key:'gate',title:'去过道',x:1.343,y:-11.737,yaw:-.028,pitch:.015}
];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function directPath(a,b,r=radius+.008){
 const n=Math.ceil(distance(a,b)/.035);
 for(let k=1;k<=n;k++){
  let t=k/n;if(!clear(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,r))return false
 }
 return true
}
// Search the real walkable area, then remove unnecessary turns sightline by sightline.
let walkGrid=null,trail=[],target=null,ending=false,trailSpeed=0;
function locatePath(start,goal){
 if(directPath(start,goal))return [goal];
 const width=151,height=208,n=width*height;
 const nearest=p=>Math.round(10*p.x)+58+width*(Math.round(10*p.y)+159);
 const pt=k=>({x:(k%width-58)/10,y:(Math.floor(k/width)-159)/10});
 if(!walkGrid){
  walkGrid=new Uint8Array(n);
  for(let k=0;k<n;k++){let p=pt(k);walkGrid[k]=clear(p.x,p.y,radius+.017)?1:0}
 }
 let source=nearest(start),dest=nearest(goal),parents=new Int32Array(n).fill(-1),q=new Int32Array(n);
 let front=0,end=0;
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
  let k=source+dy*width+dx;
  if(walkGrid[k]&&directPath(start,pt(k),radius)){parents[k]=-2;q[end++]=k}
 }
 while(front<end){
  let k=q[front++];
  if(k===dest)break;
  for(let step of [width,-width,1,-1,width+1,width-1,1-width,-width-1]){
   let j=k+step;if(!walkGrid[j]||parents[j]!==-1)continue;
   if(Math.abs(step)>1&&Math.abs(step)!==width&&(!walkGrid[k+Math.sign(step)*width]||!walkGrid[j-Math.sign(step)*width]))continue;
   parents[j]=k;q[end++]=j
  }
 }
 if(parents[dest]===-1)return [];
 let path=[goal];for(let k=dest;k>=0;k=parents[k])path.push(pt(k));
 path.reverse();
 let line=[],p=start,i=0;
 while(i<path.length){
  let j=path.length-1;
  while(j>i&&!directPath(p,path[j],radius+(p===start?0:.015)))j--;
  if(!directPath(p,path[j],radius))return [];
  p=path[j];line.push(p);i=j+1
 }
 return line
}
const angleDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
let vx=0,vy=0,joy={x:0,y:0},keys=new Set(),low=false;
function stopTrail(){
 if(!target)return;
 trail=[];ending=false;target=null;trailSpeed=0;updateTour();dirty=true
}
function routeTo(d){
 stopTrail();vx=vy=0;
 const path=locatePath(pose,d);if(!path.length){toast('请稍微退开一点，再试一次');return}
 target=d;trail=path;updateTour();dirty=true
}
function turn(desired,dt){
 const diff=angleDiff(desired,pose.yaw);
 pose.yaw+=clamp(diff*(1-Math.exp(-7.7*dt)),-dt*2.18,dt*2.18)
}
function follow(dt){
 if(ending){
  turn(target.yaw,dt);
  pose.pitch+=(target.pitch-pose.pitch)*(1-Math.exp(-6.5*dt));
  if(Math.abs(angleDiff(target.yaw,pose.yaw))<.009&&Math.abs(target.pitch-pose.pitch)<.009)stopTrail();
  return
 }
 const p=trail[0],dist=distance(p,pose);
 if(dist<.025){
  if(!clear(p.x,p.y)){stopTrail();return}
  pose.x=p.x;pose.y=p.y;trail.shift();ending=!trail.length;return
 }
 const yaw=Math.atan2(p.x-pose.x,p.y-pose.y);
 let dir=yaw;
 if(dist<.62&&trail.length>1){
  let next=trail[1];dir+=angleDiff(Math.atan2(next.x-p.x,next.y-p.y),yaw)*.45*(1-dist/.62)
 }
 turn(dir,dt);
 pose.pitch+=(-.117-pose.pitch)*(1-Math.exp(-dt*3.3));
 let speed=Math.max(0,Math.cos(angleDiff(yaw,pose.yaw)))*Math.min(1.385,(trail.length===1?dist*2.6+.12:1.32));
 trailSpeed+=(speed-trailSpeed)*(1-Math.exp(-6*dt));
 const step=Math.min(dist,trailSpeed*dt);
 const x=pose.x+(p.x-pose.x)*step/dist,y=pose.y+(p.y-pose.y)*step/dist;
 if(clear(x,y)){pose.x=x;pose.y=y}
 else{stopTrail();toast('已停下，可继续自由走动')}
}
const pressed=(...names)=>names.some(k=>keys.has(k))?1:0;
function physics(dt){
 if(door!==wantDoor){
   door=clamp(door+(wantDoor?1:-1)*dt/.85,0,1);
   if(!door)walkGrid=null;
   dirty=true;
 }
 
 const a=pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft')+joy.x;
 const f=pressed('KeyW','ArrowUp')-pressed('KeyS','ArrowDown')-joy.y;
 const t=pressed('KeyE')-pressed('KeyQ'),lift=pressed('PageUp')-pressed('PageDown');
 if(a||f||t||lift)stopTrail();
 if(target){follow(dt);dirty=true}
 else{
  pose.yaw+=t*dt*1.69;pose.pitch=clamp(pose.pitch+dt*lift*1.16,-1.45,1.45);
  const speed=(low?.73:pressed('ShiftLeft','ShiftRight')?2.44:1.414)/Math.max(1,Math.hypot(f,a));
  const cs=Math.cos(pose.yaw),sn=Math.sin(pose.yaw),accel=1-Math.exp(-dt*(a||f?14:26));
  vx+=((a*cs+f*sn)*speed-vx)*accel;vy+=((f*cs-a*sn)*speed-vy)*accel;
  if(Math.abs(vx)+Math.abs(vy)>.002||lift||t){move(vx*dt,vy*dt);dirty=true}else{vx=vy=0}
 }
 const h=ground(pose.x,pose.y)+(low?1.035:1.56);
 if(Math.abs(h-pose.z)>.0002){pose.z+=(h-pose.z)*(1-Math.exp(-dt*10));dirty=true}
}
function place(){
 if(facingCase())return "纱橱前";
 const {x,y}=pose;
 if(y>.162&&x>2.58)return x>6.32?'窗边':y>1.51&&x<5.67?'饭桌前':'右屋';
 if(y>.162)return '左屋';
 if(y< -12.24)return x>-.31&&x<1.92?'过道':'门屋';
 if(x>5.54)return y< -4.77?'厢房':'农具间';
 if(x<-.73)return '菜畦边';
 if(y>-.89&&x>2.75&&x<4.39)return '雨棚下';
 return '院子里'
}
let looking=null,walking=null,last=0,notice=0,available=false;
const stick=$('stick'),stopButton=$('stop'),knob=$('knob');
function toast(s){hint.textContent=s;notice=performance.now()+2400}
function write(el,v){if(el.textContent!==v)el.textContent=v}
function updateTour(){
 if(stopButton.hidden===!!target)stopButton.hidden=!target;
 const hide=!!target||pose.y<.18||pose.x<2.58;if(action.hidden!==hide)action.hidden=hide;
 write(action,facingCase()?(wantDoor?'关上纱橱':'打开纱橱'):'看纱橱');
 write(whereEl,distance(pose,destinations[3])<.35?'菜地边':place());
 if(performance.now()>=notice)write(hint,target?'正在带路 · 滑动画面也能停':'左手按住前进，拖动换方向 · 右手滑动转头');
}
function release(){
 looking=walking=null;joy.x=joy.y=vx=vy=0;keys.clear();knob.style.transform='';stopTrail()
}
window.go=k=>{
 release();notice=0;chosen=k;
 if(k==='case'){redSleeve=false;walkGrid=null}
 else if(!door&&!wantDoor){redSleeve=true;if(!clear(pose.x,pose.y))redSleeve=false;walkGrid=null}
 routeTo(destinations.find(d=>d.key===k))
};
window.cupboard=()=>{
 if(!facingCase()||(!wantDoor&&swingArea(pose.x,pose.y)))return window.go('case');
 redSleeve=false;wantDoor=1-wantDoor;walkGrid=null;dirty=true;chosen=wantDoor?'open':'case';updateTour()
};
stopButton.onclick=()=>{release();toast('停好了，滑动画面看四周')};
let stickBox,centerRun=false;
function steer(x,y,first){
 const r=stickBox,dx=x-r.left-r.width/2,dy=y-r.top-r.height/2,d=Math.hypot(dx,dy);
 if(first)centerRun=d<23;
 if(d>25)centerRun=false;
 joy.x=centerRun?0:dx/Math.max(36,d);joy.y=centerRun?-1:dy/Math.max(36,d);
 knob.style.transform='translate('+39*joy.x+'px,'+39*joy.y+'px)'
}
function pressInput(el,id,x,y){
 if(!live)return;
 if(el===stick&&walking===null){
  walking=id;stickBox=stick.getBoundingClientRect();steer(x,y,true)
 }else if(el===canvas&&!looking)looking={id,x,y};
 else return;
 stopTrail();dirty=true
}
function slideInput(id,x,y){
 if(walking===id)steer(x,y,false);
 if(!looking||looking.id!==id)return;
 pose.yaw-=(x-looking.x)*.0045;pose.pitch=clamp(pose.pitch+(y-looking.y)*.0045,-1.36,1.36);
 looking.x=x;looking.y=y;dirty=true
}
function liftInput(id){
 if(walking===id){walking=null;joy.x=joy.y=vx=vy=0;knob.style.transform=''}
 if(looking&&looking.id===id)looking=null
}
for(const el of [canvas,stick]){
 el.addEventListener('contextmenu',e=>e.preventDefault());
 for(const type of ['touchstart','touchmove','touchend','touchcancel']){
  el.addEventListener(type,e=>{
   if(e.cancelable)e.preventDefault();
   for(const t of Array.from(e.changedTouches)){
    const id='t'+t.identifier;
    if(type==='touchstart')pressInput(el,id,t.clientX,t.clientY);
    else if(type==='touchmove')slideInput(id,t.clientX,t.clientY);
    else liftInput(id)
   }
  },{passive:false})
 }
 el.onpointerdown=e=>{
  if(e.pointerType==='touch'&&('ontouchstart' in window||window.TouchEvent))return;
  pressInput(el,e.pointerId,e.clientX,e.clientY);
  try{el.setPointerCapture(e.pointerId)}catch{}
 };
 el.onlostpointercapture=e=>liftInput(e.pointerId)
}
addEventListener('pointermove',e=>slideInput(e.pointerId,e.clientX,e.clientY));
for(const type of ['pointerup','pointercancel'])addEventListener(type,e=>liftInput(e.pointerId));
addEventListener('pagehide',release);
addEventListener('pageshow',()=>{if(live){release();dirty=true}});
addEventListener('keydown',e=>{if(live){keys.add(e.code);if(e.code==='Escape')release()}});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',release);
document.addEventListener('visibilitychange',()=>{release();dirty=true});
addEventListener('resize',()=>{if(live){if(walking!==null||looking)release();rest=false;activity=performance.now();resize();dirty=true}});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();release();fallback(Error('三维画面已中断'))});
function tick(t){
 if(!live)return;
 if(t-last>=14){
  const dt=Math.min(.11,(t-last)*.001);last=t;
  try{
   if(target||door!==wantDoor||keys.size||joy.x||joy.y||vx||vy||dirty||Math.abs(ground(pose.x,pose.y)+1.56-pose.z)>.0002)physics(dt);
   adjust(t,dt);if(dirty){render();updateTour()}
   if(notice&&t>=notice){notice=0;updateTour()}
  }catch(e){
   if(rest&&!gl.isContextLost()){
    high=rest=false;label();moveCap=215000;resize();dirty=true;toast('已切到流畅模式')
   }else{fallback(Error('三维绘制失败'));return}
  }
 }
 loopId=requestAnimationFrame(tick)
}
let loopId=0;function start(){
 if(failed)return;
 const k=chosen==='open'?'case':chosen;
 live=true;document.body.className='live';stick.hidden=false;mode.hidden=false;mode.textContent='看图';
 mode.onclick=()=>{
  release();live=false;document.body.className='';stick.hidden=true;mode.textContent='开始走';mode.onclick=start;
  hint.textContent='看图模式 · 点右上角继续走';view(pose.y>.17&&pose.x>2.58?(facingCase()?(wantDoor?'open':'case'):'room'):(pose.x<0||distance(pose,destinations[3])<.35)?'garden':'yard')
 };
 activity=performance.now();resize();render();updateTour();cancelAnimationFrame(loopId);loopId=requestAnimationFrame(tick);
 if(k!=='yard'||available)window.go(k);
 available=true
}
async function prepare(){
 if(!gl)throw Error('无法启动 WebGL 2');if(!MeshoptDecoder.supported)throw Error('模型解码不可用');
 const loadStart=performance.now();const data=Promise.all([get('0.bin'),get('paint.bin'),MeshoptDecoder.ready]);
 skyProg=makeProgram(fullVS,skyFS);litProg=makeProgram(modelVS,modelFS);postProg=makeProgram(fullVS,postFS);sunProg=makeProgram(shadowVS,shadowFS);
 sceneFbo=gl.createFramebuffer();
 const [geometry,paint]=await data;
 if(failed)return;
 if(performance.now()-loadStart>6500){constrained=true;if(!manual)high=false;label()}
 unpack(0,geometry);await images(paint);makeShadow();resize();
 if(gl.getError()||gl.isContextLost()||failed)throw Error('gpu');
 clearTimeout(timer);
 window.ready3D=true;start();
 performance.mark('walk-ready');setTimeout(stream,1250);
 setTimeout(async()=>{
  try{
   const bytes=await get('1.bin');
   while(!failed&&(looking||walking!==null||target||document.hidden))await new Promise(r=>setTimeout(r,250));
   if(!failed)unpack(1,bytes)
  }catch{}
 },slow()?3400:950)
}
prepare().catch(e=>fallback(Error(/WebGL|解码|网络/.test(e.message)?e.message:'三维初始化失败')))
})();