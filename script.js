const workshops = [
    { id: 1, title: 'Скетчинг', category: 'Творчество', places: 3, description: 'Нарисуем городской пейзаж маркерами.' },
    { id: 2, title: 'Керамика', category: 'Творчество', places: 0, description: 'Сделае небольшую чашку из.' },
    { id: 3, title: 'Робототехника', category: 'Техника', places: 4, description: 'Соберём робота, который объезжает препятствия.' },
    { id: 4, title: '3D-печать', category: 'Техника', places: 0, description: 'Подготовим модель и посмотрим, как её печатает принтер.' },
    { id: 5, title: 'Леттеринг', category: 'Творчество', places: 2, description: 'Сделаем открытку с надписью от руки.' },
];

const workshopsList = document.getElementById('workshopsList')
const FrPlace = document.getElementById('FrPlace')
const select = document.getElementById('select')
const search = document.getElementById('search')
const details = document.getElementById('details')
const titles = document.getElementById('title')
const showTitleBtn = document.getElementById('showTitle')

function getVisibleWorkshop() {
    const category = select.value;
    const onlyWithPlaces = FrPlace.checked
    const query = search.value.trim().toLowerCase()

    return workshops.filter((workshop) => {
        if (category && workshop.category !== category) return false;
        if (onlyWithPlaces && workshop.places <= 0) return false
        return true
    })
}

function showDetails(id) {
    const found = workshops.find((workshop) => workshop.id === id)

    if (found === undefined) {
        details.textContent = 'Ничего не найдено'
        return
    }
    details.textContent = `${found.title}: ${found.description}`
}

function Render() {
    workshopsList.innerHTML = '';
    details.innerHTML = ''

    const visible = getVisibleWorkshop();

    if (visible.length === 0) {
        const li = document.createElement('li')
        li.textContent = 'Ничего не найдено'
        workshopsList.append(li)
        return
    }

    visible.forEach((el) => {
        const li = document.createElement('li')
        li.textContent = `Название: ${el.title}, Категории: ${el.category}, Места: ${el.places}`;
        workshopsList.append(li)
    })

}

select.addEventListener('change', Render)
FrPlace.addEventListener('change', Render)

Render()