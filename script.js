const show = document.querySelector(".show")
const hide = document.querySelector(".hide")
const nav = document.querySelector(".nav")

const handleShowNav = () => {
    document.body.style.background = 'hsl(233, 8%, 79%)'
    document.body.style.overflow = 'hidden'
    nav.style.display = 'flex'
    show.style.display = 'none'
    hide.style.display = 'block'
}
show.addEventListener('click', handleShowNav)

const handleHideNav = () => {
    document.body.style.background = 'hsl(36, 100%, 99%)'
    document.body.style.overflow = 'auto'
    nav.style.display = 'none'
    show.style.display = 'block'
    hide.style.display = 'none'
}
hide.addEventListener('click', handleHideNav)