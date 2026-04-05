document.addEventListener('DOMContentLoaded', () => {
    const generateTokenButton = document.getElementById('generate-token');
    const tokenDisplay = document.getElementById('token-display');

    generateTokenButton.addEventListener('click', generateToken);
    
    // Generate initial token
    generateToken();
    
    function generateToken() {
        // Simulate AI-generated token data
        const tokenNames = ['NeuralCoin', 'AIChain', 'CryptoMind', 'SynapseToken', 'DeepMindCoin'];
        const tokenSymbols = ['NLC', 'AIC', 'CTK', 'SYN', 'DMC'];
        const tokenPrices = [0.001, 0.005, 0.01, 0.02, 0.05];
        const tokenRarities = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
        
        const randomName = tokenNames[Math.floor(Math.random() * tokenNames.length)];
        const randomSymbol = tokenSymbols[Math.floor(Math.random() * tokenSymbols.length)];
        const randomPrice = (Math.random() * 0.05).toFixed(6);
        const randomRarity = tokenRarities[Math.floor(Math.random() * tokenRarities.length)];
        
        const tokenData = {
            name: randomName,
            symbol: randomSymbol,
            price: randomPrice,
            rarity: randomRarity
        };
        
        tokenDisplay.innerHTML = `
            <div>
                <h2>${tokenData.name} (${tokenData.symbol})</h2>
                <p>Price: ${tokenData.price} ETH</p>
                <p>Rarity: ${tokenData.rarity}</p>
            </div>
        `;
    }
});