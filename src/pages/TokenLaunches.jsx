export default function TokenLaunches() {

const launches=[
{
token:"WLENS",
contract:"7XqAbCdEfGh123456789Pump",
freshWallet:"8NZBdHfhzph2XAENzPBdJy1XwpD59x5wxXNmouLYrMGh",
status:"Detected",
marketCap:"$2,450"
}
];

return(
<div>

<h1 style={{color:"#fff"}}>Token Launches</h1>

<div style={{
background:"#111827",
marginTop:"20px",
borderRadius:"16px",
overflow:"hidden"
}}>

<table style={{width:"100%",borderCollapse:"collapse"}}>

<thead style={{background:"#0F172A"}}>

<tr>
<th style={{padding:"16px",color:"#fff",textAlign:"left"}}>Token</th>
<th style={{padding:"16px",color:"#fff",textAlign:"left"}}>Contract</th>
<th style={{padding:"16px",color:"#fff",textAlign:"left"}}>Fresh Wallet</th>
<th style={{padding:"16px",color:"#fff",textAlign:"left"}}>Market Cap</th>
<th style={{padding:"16px",color:"#fff",textAlign:"left"}}>Status</th>
</tr>

</thead>

<tbody>

{launches.map((t,i)=>(

<tr key={i}>

<td style={{padding:"16px",color:"#fff"}}>{t.token}</td>

<td style={{padding:"16px",color:"#CBD5E1",fontFamily:"monospace"}}>
{t.contract}
</td>

<td style={{padding:"16px",color:"#CBD5E1",fontFamily:"monospace"}}>
{t.freshWallet}
</td>

<td style={{padding:"16px",color:"#FACC15"}}>
{t.marketCap}
</td>

<td style={{padding:"16px"}}>
<span style={{
background:"#14532D",
color:"#22C55E",
padding:"6px 12px",
borderRadius:"20px"
}}>
{t.status}
</span>
</td>

</tr>

))}

</tbody>

</table>

</div>

</div>
);

}
