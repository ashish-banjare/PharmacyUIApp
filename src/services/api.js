const Base_URL = "https://localhost:7164/api";

export async function getMedicines(search = ""){
    const result = await fetch(`${Base_URL}/medicines?search=${search}`);
    return result.json();
}

export async function addMedicine(data)
{
    const res = await fetch(`${Base_URL}/medicines`, {
        method:'POST',
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(data)
    });

    return await res.json();
}