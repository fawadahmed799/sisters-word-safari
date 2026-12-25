(() => {
  const words=['LION','TREE','STAR','MOON'], size=8, alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ', board=document.querySelector('#board'), message=document.querySelector('#message');
  const cells=Array.from({length:size*size},()=>alphabet[Math.floor(Math.random()*alphabet.length)]);
  const spots=[];
  function place(word,r,c,dr,dc){[...word].forEach((ch,i)=>{cells[(r+dr*i)*size+c+dc*i]=ch});spots.push([...word].map((_,i)=>(r+dr*i)*size+c+dc*i))}
  place('LION',0,0,0,1);place('TREE',0,7,1,0);place('STAR',2,1,1,1);place('MOON',4,7,1,-1);
  const found=new Set();let first=null;
  function draw(){board.innerHTML='';cells.forEach((ch,i)=>{const b=document.createElement('button');b.className='letter'+(spots.some((p,n)=>found.has(n)&&p.includes(i))?' found':'');b.textContent=ch;b.setAttribute('aria-label',`Row ${Math.floor(i/size)+1}, column ${i%size+1}, ${ch}`);b.onclick=()=>pick(i);board.append(b)});document.querySelector('#found').textContent=`${found.size} / ${words.length}`;document.querySelector('#words').textContent=words.filter((_,i)=>!found.has(i)).join(' · ')||'ALL FOUND!'}
  function pick(i){if(first===null){first=i;message.textContent='Now tap the last letter of the word.';board.children[i].classList.add('selected');return}const r=Math.floor(first/size),c=first%size,R=Math.floor(i/size),C=i%size,dr=Math.sign(R-r),dc=Math.sign(C-c),length=Math.max(Math.abs(R-r),Math.abs(C-c))+1;let path=[];if((dr===0||dc===0||Math.abs(R-r)===Math.abs(C-c))){for(let j=0;j<length;j++)path.push((r+dr*j)*size+c+dc*j)}const match=spots.findIndex((p,n)=>!found.has(n)&&(same(path,p)||same(path,[...p].reverse())));if(match>=0){found.add(match);message.textContent=`You found ${words[match]}! Great spotting! 🐾`;if(found.size===4)message.textContent='Safari superstar! You found every word! 🌟'}else message.textContent='No word there yet. Try another one!';first=null;draw()}
  function same(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i])}
  function restart(){location.reload()}
  document.querySelector('#restart').onclick=restart;draw();
})();
