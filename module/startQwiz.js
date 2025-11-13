


// const submitBtn = document.getElementById('submitBtn');
const startQwiz_button = document.getElementById('startQwiz_button');
const input_name = document.getElementById('input_name')
const textInput = document.getElementById('input_name');


// export function activ_btn() {
//     const inputValue = input_name.value.trim()
//     if (inputValue === '') {
//         startQwiz_button.disabled = true
//     } else {
//         startQwiz_button.disabled = false

//     }
// }

export function activ_btn(){
 const inputValue = input_name.value.trim()
    if (inputValue === '') {
        startQwiz_button.disabled = true
    } else {
        startQwiz_button.disabled = false

    }
}