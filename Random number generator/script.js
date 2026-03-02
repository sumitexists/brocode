const btn = document.getElementById('btn');

btn.onclick = () => {
    const min = document.getElementById('min').value ;
    const max = document.getElementById('max').value ;
    const Num = Math.floor(Math.random()*(Math.max(min, max) - Math.min(min, max))) + Math.min(max , min);
    document.getElementById('myH3').textContent = `Generated number is ${Num}`;
}