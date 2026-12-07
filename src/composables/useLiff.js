import { ref } from 'vue'
import liff from '@line/liff'
import { LIFF_ID, GAS_URL } from '@/config'

const name = ref('')
const userId = ref('')
const role = ref('')
const isReady = ref(false)
export async function initLiff() {

    await liff.init({
        liffId: LIFF_ID
    })

    const profile =
        await liff.getProfile()

    name.value =
        profile.displayName

    userId.value =
        profile.userId

    const r =
        await fetch(
            `${GAS_URL}?action=role&userId=${userId.value}`
        )

    role.value =
        await r.text() ?? '' // 若後端給 null 或 undefined，自動轉為空字串 ''

    isReady.value = true
}

export function useLiff() {
    return {
        name,
        userId,
        role,
        isReady
    }
}