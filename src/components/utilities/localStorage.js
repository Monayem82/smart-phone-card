const getLocalStorageData = () => {
    const storedData = localStorage.getItem('card');
    return storedData ? JSON.parse(storedData) : [];
}

const saveToLocalStorage = (data) => {
    localStorage.setItem('card', JSON.stringify(data));
}

const addToLocalStorage = (item) => {
    const currentData = getLocalStorageData();
    currentData.push(item);
    saveToLocalStorage(currentData);
}

const removeLocalStorageCardData = (id) => {
    const currentData = getLocalStorageData();
    const updatedData = currentData.filter(item => item.id !== id);
    saveToLocalStorage(updatedData);
}

export {
    getLocalStorageData,
    saveToLocalStorage,
    addToLocalStorage,
    removeLocalStorageCardData
};