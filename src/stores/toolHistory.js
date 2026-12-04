import { ref } from 'vue'

const records = ref([])

export function useToolHistory(){

    function addRecord(
        type,
        value
    ){

        records.value.unshift({

            id:Date.now(),

            type,

            value,

            createTime:
                new Date()
                    .toLocaleString()

        })

    }

    return {

        records,

        addRecord

    }

}