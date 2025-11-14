const wrapper =document.querySelector('.wrapper');
const registerLink=document.querySelector('.register-link');
const LogregLink=document.querySelector('.logreg-link');

registerLink.onClick=()=>{
    wrapper.classList.add('active');
}
