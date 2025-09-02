export async function getApi(url) {
   const response = await fetch(String(url))
   return (
    await response.json()
   )
}
