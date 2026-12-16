// Lanczos log-gamma and regularized upper incomplete gamma.
function logGamma(z:number):number {
  const p=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-0.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7]
  if(z<0.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*z))-logGamma(1-z)
  z-=1;let s=0.99999999999980993;for(let i=0;i<p.length;i++)s+=p[i]/(z+i+1)
  const t=z+7.5;return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(s)
}
const clamp=(p:number)=>Math.max(0,Math.min(1,p))
export function chiSquareP(chi:number,df:number):number {
  if(chi<0||df<=0||!Number.isFinite(chi)||!Number.isFinite(df))throw Error('Invalid chi-square parameters')
  if(chi===0)return 1
  const a=df/2,x=chi/2, factor=Math.exp(a*Math.log(x)-x-logGamma(a)), eps=1e-14,tiny=1e-300
  if(x<a+1){let term=1/a,sum=term;for(let i=1;i<=10000;i++){term*=x/(a+i);sum+=term;if(Math.abs(term)<Math.abs(sum)*eps)return clamp(1-factor*sum)}}
  else {let b=x+1-a,c=1/tiny,d=1/b,h=d;for(let i=1;i<=10000;i++){const an=-i*(i-a);b+=2;d=an*d+b;if(Math.abs(d)<tiny)d=tiny;c=b+an/c;if(Math.abs(c)<tiny)c=tiny;d=1/d;const delta=d*c;h*=delta;if(Math.abs(delta-1)<eps)return clamp(factor*h)}}
  throw Error('Chi-square probability did not converge')
}
const logChoose=(n:number,k:number)=>logGamma(n+1)-logGamma(k+1)-logGamma(n-k+1)
export function fisherExact(a:number,b:number,c:number,d:number){
  if([a,b,c,d].some(v=>!Number.isSafeInteger(v)||v<0))throw Error('Fisher requires nonnegative integer counts')
  const r=a+b,s=c+d,k=a+c,n=r+s,lo=Math.max(0,k-s),hi=Math.min(r,k)
  if(hi-lo>100000)throw Error('Fisher exact enumeration limit exceeded')
  const lp=(v:number)=>logChoose(r,v)+logChoose(s,k-v)-logChoose(n,k)
  const observed=lp(a);let left=0,right=0,two=0,total=0
  for(let v=lo;v<=hi;v++){const l=lp(v),p=Math.exp(l);total+=p;if(v<=a)left+=p;if(v>=a)right+=p;if(l<=observed+1e-9)two+=p}
  return {left:clamp(left/total),right:clamp(right/total),two:clamp(two/total)}
}
