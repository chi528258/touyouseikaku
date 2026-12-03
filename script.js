function updateMeta(){
  const name=document.getElementById('clientName').value.trim();
  const date=document.getElementById('birthDate').value;
  const birth=date ? new Date(date+'T00:00:00').toLocaleDateString('ja-JP') : '';
  document.querySelectorAll('.report-meta').forEach(el=>{
    el.textContent=[name,birth].filter(Boolean).join('　｜　');
  });
}
document.getElementById('clientName').addEventListener('input',updateMeta);
document.getElementById('birthDate').addEventListener('change',updateMeta);
function printReport(id){
  updateMeta();
  document.body.classList.remove('print-one','print-two');
  document.body.classList.add('printing',id==='report1'?'print-one':'print-two');
  window.print();
}
window.addEventListener('afterprint',()=>{
  document.body.classList.remove('printing','print-one','print-two');
});
