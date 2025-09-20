import express from 'express'

const app = express()


// app.get('/', (req, res) => {
//     res.send("Server is Ready");
// })

app.get('/api/jokes' , (req, res) => {
    const jokes = [
            {
            id: 1,
            title: "JavaScript Romance",
            content: "Why did the developer go broke? Because he used up all his cache."
            },
            {
            id: 2,
            title: "HTML Trouble",
            content: "Why did the HTML file break up with the CSS file? Because it found style elsewhere."
            },
            {
            id: 3,
            title: "Database Mood",
            content: "Why don't databases ever gossip? Because they don’t like to spread queries."
            },
            {
            id: 4,
            title: "Programmer's Coffee",
            content: "Why do programmers prefer dark mode? Because light attracts bugs."
            },
            {
            id: 5,
            title: "Reacting Hard",
            content: "Why was the React developer so calm? Because he had all his states under control."
            }
        ];
    res.json(jokes);      
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server Ready at http://localhost:${port}`)
})

