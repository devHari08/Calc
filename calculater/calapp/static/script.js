function equalto()
{
    var expr=document.getElementById('display').value;
    document.getElementById('display').value=eval(expr);
}
function show(a)
{
    document.getElementById('display').value+=a;
}

function remove()
{
    document.getElementById('display').value="";
}