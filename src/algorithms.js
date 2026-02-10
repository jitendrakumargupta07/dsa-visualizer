export const bubbleSort = async (arr, setArr) => {
  let a = [...arr]
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      if (a[j] > a[j + 1]) {
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        setArr([...a])
        await delay()
      }
    }
  }
}

export const linearSearch = async (arr, target, setActive) => {
  for (let i = 0; i < arr.length; i++) {
    setActive(i)
    await delay()
    if (arr[i] === target) return
  }
}

const delay = () => new Promise(res => setTimeout(res, 300))
