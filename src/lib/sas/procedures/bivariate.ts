import {isMissing} from '../runtime/missing'
import {mean,ss,type Context} from '../runtime/context'
export function execute(c:Context){const {d,statement,numeric,table,r,step}=c;
 let x:string,y:string; if(step.name==='REG'){const m=statement(/^model\s+(\w+)\s*=\s*(\w+)$/);y=m[1];x=m[2]}else if(step.name==='CORR'){const m=statement(/^var\s+(\w+)\s+(\w+)$/);x=m[1];y=m[2]}else{const m=statement(/^scatter\s+x\s*=\s*(\w+)\s+y\s*=\s*(\w+)$/);x=m[1];y=m[2]}
 numeric(x);numeric(y);const points=d.rows.filter(row=>!isMissing(row[x])&&!isMissing(row[y])).map(row=>({x:row[x] as number,y:row[y] as number}));const a=points.map(p=>p.x),b=points.map(p=>p.y),n=a.length;
 if(step.name==='SGPLOT'){r.charts.push({title:'Scatter Plot',type:'scatter',x,y,points});return;}
 if(n<2||ss(a)===0)throw Error('Insufficient predictor variation');const mx=mean(a),my=mean(b),cross=a.reduce((s,v,i)=>s+(v-mx)*(b[i]-my),0);
 if(step.name==='CORR'){table('Pearson Correlation',['N',x+' / '+y],[[n,ss(b)?cross/Math.sqrt(ss(a)*ss(b)):null]]);return;}
 if(n<3)throw Error('REG requires at least three complete observations in this simulator');const slope=cross/ss(a),intercept=my-slope*mx;const fitted=points.map(p=>({...p,fit:intercept+slope*p.x})).sort((p,q)=>p.x-q.x);const sse=fitted.reduce((s,p)=>s+(p.y-p.fit)**2,0);table('Model Fit',['N','R-Square','Root MSE'],[[n,ss(b)?1-sse/ss(b):null,Math.sqrt(sse/(n-2))]]);table('Parameter Estimates',['Variable','Estimate'],[['Intercept',intercept],[x,slope]]);r.charts.push({title:'Fit Plot',type:'regression',x,y,points:fitted});}
