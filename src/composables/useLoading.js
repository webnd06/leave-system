import { ref } from 'vue'

const loading = ref(false)

const message = ref('載入中...')

function showLoading(
    text = '載入中...'
){

    message.value = text

    loading.value = true

}

function hideLoading(){

    loading.value = false

}

function isLoading(){

    return loading.value

}

export function useLoading(){

    return {
        loading,
        message,
        showLoading,
        hideLoading,
        isLoading
    }

}