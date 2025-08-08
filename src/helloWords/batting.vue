<template>
  <div class="random-text-container">
    <h1>Random Text Generator</h1>
    <form id="textForm">
      <div id="randomText">Click the button to generate random text!</div>
      <button type="button" @click="generateRandomText">Generate Text</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'RandomTextGenerator',
  data() {
    return {
      texts: [
        'The quick brown fox jumps over the lazy dog.',
        'Programming is the art of telling another human what one wants the computer to do.',
        'Life is what happens when you\'re busy making other plans.',
        'Simplicity is the ultimate sophistication.',
        'The only way to do great work is to love what you do.',
        'In the middle of difficulty lies opportunity.',
        'Stay hungry, stay foolish.',
        'The best way to predict the future is to invent it.',
      ],
    };
  },
  methods: {
    generateRandomText() {
      const randomIndex = Math.floor(Math.random() * this.texts.length);
      document.getElementById('randomText').textContent = this.texts[randomIndex];
    },
  },
};
</script>

<style scoped>
.random-text-container {
  font-family: Arial, sans-serif;
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
}

#randomText {
  margin: 20px 0;
  padding: 15px;
  border: 1px solid #ddd;
  min-height: 50px;
  background-color: #f9f9f9;
  border-radius: 5px;
}

button {
  padding: 10px 20px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background-color: #45a049;
}
</style>
