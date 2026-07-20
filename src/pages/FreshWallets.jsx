export default function FreshWallets() {

const wallets=[
{
wallet:"8NZBdHfhzph2XAENzPBdJy1XwpD59x5wxXNmouLYrMGh",
funding:"Dv34prGm2BT7Ph2n6qKLgzeLgjnii87RJJ7Db6ZQQvKM",
status:"Monitoring",
until:"2026-07-19"
}
];

return(
<div>

<h1 style={{color:"#fff"}}>Fresh Wallets</h1>

<div style={{
background:"#111827",
borderRadius:"16px",
marginTop:"20px",
overflow:"hidden"
}}>

<table style={{width:"100%",borderCollapse:"collapse"}}>

<thead style={{background:"#0F172A"}}>

<tr>
<th style={{padding:"16px",color:"#fff",textAlign:"left"}}>Fresh Wallet</th>
<th style={{padding:"16px",color:"#fff",textAlign:"left"}}>Funding Wallet</th>
<th style={{padding:"16px",color:"#fff",textAlign:"left"}}>Status</th>
<th style={{padding:"16px",color:"#fff",textAlign:"left"}}>Monitor Until</th>
</tr>

</thead>

<tbody>

{wallets.map((w,i)=>(

<tr key={i}>

<td style={{padding:"16px",color:"#CBD5E1",fontFamily:"monospace"}}>
{w.wallet}
</td>

<td style={{padding:"16px",color:"#CBD5E1",fontFamily:"monospace"}}>
{w.funding}
</td>

<td style={{padding:"16px"}}>
<span style={{
background:"#14532D",
padding:"6px 12px",
borderRadius:"20px",
color:"#22C55E"
}}>
{w.status}
</span>
</td>

<td style={{padding:"16px",color:"#fff"}}>
{w.until}
</td>

</tr>

))}

</tbody>

</table>

</div>

</div>
);

}
