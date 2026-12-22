const formatPrice = (amount) => `${amount} ₾`;
const isValidHours = (hours) => hours >= 1 && hours <= 24;

function calculateFee(hours) {
    const fee = hours * 3;

    if (fee > 20) {
        return 20;
    }

    return fee;
}

function applyDiscount(price, percent) {
    return price - (price * percent) / 100;
}

// მთავარი კოდი
const hours = Number(prompt('რამდენი საათი იდგა მანქანა? (1–24)'));

if (!isValidHours(hours)) {
    console.log('საათები არასწორია');
    alert('ჩაწერე რიცხვი 1-დან 24-მდე');
} else {
    const baseFee = calculateFee(hours);
    let total = baseFee;

    if (confirm('ამ უბნის მცხოვრები ხარ?')) {
        total = applyDiscount(baseFee, 50);
    }

    console.log(`საათები: ${hours}`);
    console.log(`ტარიფით: ${formatPrice(baseFee)}`);
    console.log(`გადასახდელი: ${formatPrice(total)}`);
    alert(`გადასახდელია ${formatPrice(total)}`);
}