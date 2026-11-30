const workshops = [
    { id: 1, title: 'Скетчинг', category: 'Творчество', places: 3, description: 'Нарисуем городской пейзаж маркерами.'}
    { id: 2, title: 'Керамика', category: 'Творчество', places: 0, description: 'Сделае небольшую чашку из.'}
    { id: 3, title: 'Робототехника', category: 'Техника', places: 4, description: 'Соберём робота, который объезжает препятствия.'}
    { id: 4, title: '3D-печать', category: 'Техника', places: 0, description: 'Подготовим модель и посмотрим, как её печатает принтер.'}
    { id: 2, title: 'Леттеринг', category: 'Творчество', places: 2, description: 'Сделаем открытку с надписью от руки.'}
]

const workshopsList = document.getElementById('workshopsList')
const FrPlace = document.getElementById('FrPlace')
const select = document.getElementById('select')

function Render() {
    workshopsList.innerHTML = ''
    workshops.forEach((el) => {
        const li = document.createElement('li')
        li.append(`Название: ${el.title}, Категории: ${el.category}, Места: ${el.palces}`)
       workshopsList.append(li)
    }) 
    
}

select.addEventListener('chage', () => {
    Render()
})

FrPlace.addEventListener('change', () => {
    Render()
})

Render()