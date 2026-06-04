const searchInput = document.getElementById('searchInput');
const searchList = document.getElementById('searchList');

searchInput.addEventListener('keyup', filterRecords);

function filterRecord(){
    const text = searchInput.value.tolowerCase();

    const items = searchList.getElementsByTagName('li');

    Array.from(items).forEach(function(item){
      
        const itemName = item.textContent.toLowerCase();

        if(itemName.indexOf(text) != -1){
            items.style.display = 'block';
        }else{
            item.style.display = 'none';
        }
    })
}