const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            chuck: [ 
                { 
                    "icon_url": "https://assets.chucknorris.host/img/avatar/chuck-norris.png", 
                    "value": "Chuck Norris can skydive into outer space." 
                }, 
                { 
                    "icon_url": "https://assets.chucknorris.host/img/avatar/chuck-norris.png", 
                    "value": "The chief export of Chuck Norris is pain." 
                }, 
                { 
                    "icon_url": "https://assets.chucknorris.host/img/avatar/chuck-norris.png", 
                    "value": "Chuck Norris doesn't read books. He stares them down until he gets the information he wants." 
                }, 
                { 
                    "icon_url": "https://assets.chucknorris.host/img/avatar/chuck-norris.png", 
                    "value": "Time waits for no man. Unless that man is Chuck Norris." 
                }, 
                { 
                    "icon_url": "https://assets.chucknorris.host/img/avatar/chuck-norris.png", 
                    "value": "If you spell Chuck Norris in Scrabble, you win. Forever." 
                } 
            ]
        }
    }
});

app.component('chuck-card', {
    props: ['icon_url', 'joke_value'],
    template: `
        <div class="card h-100 shadow-sm border-0">
            <div class="bg-secondary p-4 d-flex justify-content-center rounded-top">
                <img :src="icon_url" class="card-img-top" alt="Chuck Norris" style="max-width: 120px;">
            </div>
            
            <div class="card-body d-flex align-items-center">
                <p class="card-text text-center w-100 fs-5">{{ joke_value }}</p>
            </div>
        </div>
    `
});
app.mount('#app');