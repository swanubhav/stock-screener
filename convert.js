async function convertCSVtoJSON() {
    const response = await fetch("EQUITY_L.csv");
    const text = await response.text();

    const rows = text.split("\n").slice(1); 

    const data = rows.map(row => {
        const cols = row.split(",");

        return {
            symbol: cols[0]?.trim(),
            name: cols[1]?.trim()
        };
    }).filter(item => item.symbol); 

    console.log(JSON.stringify(data, null, 2));
}

convertCSVtoJSON();
