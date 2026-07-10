const seededRandom = function (seed) {
    var m = 2**35 - 31;
    var a = 185852;
    var s = seed % m;
    return function () {
        return (s = s * a % m) / m;
    };
}

export const fetchAPI = function(date) {
    let result = [];
    let day = new Date(date).getDate() || 21;
    let random = seededRandom(day);

    for(let i = 17; i <= 23; i++) {
        if(random() < 0.5) { result.push(i + ':00'); }
        if(random() < 0.5) { result.push(i + ':30'); }
    }
    return result.length > 0 ? result : ['18:00', '19:00', '20:00', '21:00'];
};

export const submitAPI = function(formData) {
    return true;
};
