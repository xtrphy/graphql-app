const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const cors = require('cors');
const schema = require('./schema');
const users = [{ id: "1", username: "Xtrphy", age: 18 }];

const app = express();
app.use(cors());

const createUser = (input) => {
    const id = Date.now()
    return {
        id, ...input
    }
}

const root = {
    getAllUsers: () => {
        return users;
    },

    getUser: ({ id }) => {
        return users.find(user => user.id === id);
    },

    createUser: ({ input }) => {
        const user = createUser(input);
        users.push(user);
        return user;
    },
}

app.use('/graphql', graphqlHTTP({
    graphiql: true,
    schema,
    rootValue: root,
    customFormatErrorFn: (err) => {
        console.error('GraphQL Error:', err);
        return { message: err.message, stack: err.stack ? err.stack.split('\n') : [] };
    }
}));

app.listen(3000, () => console.log('http://localhost:3000'));