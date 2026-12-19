// Regularized incomplete beta (Lanczos + continued fraction).
function logGamma(z: number): number {
  const coeff = [676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-0.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7]
  if (z < .5) return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*z))-logGamma(1-z)
  z -= 1
  let s = .99999999999980993
  coeff.forEach((v,i)=>{s += v/(z+i+1)})
  const t = z+7.5
  return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(s)
}
function fraction(a:number,b:number,x:number):number {
  const tiny=1e-300, safe=(v:number)=>Math.abs(v)<tiny?tiny:v
  let c=1,d=1/safe(1-(a+b)*x/(a+1)),h=d
  for(let m=1;m<=10000;m++){
    let t=m*(b-m)*x/((a+2*m-1)*(a+2*m))
    d=1/safe(1+t*d); c=safe(1+t/c); h*=d*c
    t=-(a+m)*(a+b+m)*x/((a+2*m)*(a+2*m+1))
    d=1/safe(1+t*d); c=safe(1+t/c)
    const delta=d*c; h*=delta
    if(Math.abs(delta-1)<1e-14)return h
  }
  throw Error('Student t calculation did not converge')
}
function beta(x:number,a:number,b:number):number {
  if(x<=0)return 0
  if(x>=1)return 1
  const factor=Math.exp(logGamma(a+b)-logGamma(a)-logGamma(b)+a*Math.log(x)+b*Math.log1p(-x))
  const p=x<(a+1)/(a+b+2)?factor*fraction(a,b,x)/a:1-factor*fraction(b,a,1-x)/b
  return Math.max(0,Math.min(1,p))
}
export function tTwoSidedP(t:number,df:number):number {
  if(!Number.isFinite(df)||df<=0||Number.isNaN(t))throw Error('Invalid t parameters')
  if(t===0)return 1
  return beta(df/(df+t*t),df/2,.5)
}
const criticalCache=new Map<string,number>()
export function tCritical(p:number,df:number):number {
  if(!(p>0&&p<1))throw Error('Invalid t probability')
  if(p===.5)return 0
  if(p<.5)return -tCritical(1-p,df)
  const key=df+":"+p,cached=criticalCache.get(key)
  if(cached!==undefined)return cached
  const tail=2*(1-p)
  let lo=0,hi=1
  while(tTwoSidedP(hi,df)>tail){hi*=2;if(hi>1e15)throw Error('Confidence level too extreme')}
  for(let i=0;i<70;i++){const m=(lo+hi)/2;if(tTwoSidedP(m,df)>tail)lo=m;else hi=m}
  const answer=(lo+hi)/2
  if(criticalCache.size>=2048)criticalCache.clear()
  criticalCache.set(key,answer)
  return answer
}
