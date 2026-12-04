import { defineStore } from 'pinia'

export const useHistoryStore = defineStore(
    'history',
    {

      state: () => ({

        items: []

      }),

      actions: {

        addHistory(item){

          const newItem = {

            id: crypto.randomUUID(),

            timestamp: Date.now(),

            ...item

          }

          this.items.unshift(newItem)

        },

        removeHistory(id){

          this.items =
              this.items.filter(
                  item => item.id !== id
              )

        },

        clearHistory(){

          this.items = []

        }

      },

      persist: true

    }
)