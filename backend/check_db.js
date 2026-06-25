const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/portfolio')
    .then(async () => {
        console.log('Connected to MongoDB');
        
        const contactSchema = new mongoose.Schema({
            name: String,
            email: String,
            message: String,
            date: { type: Date, default: Date.now }
        });

        const Contact = mongoose.model('Contact', contactSchema);

        const counts = await Contact.countDocuments();
        console.log('Total documents in contacts:', counts);

        const latest = await Contact.find().sort({ date: -1 }).limit(5);
        console.log('Latest 5 messages:', JSON.stringify(latest, null, 2));

        process.exit(0);
    })
    .catch(err => {
        console.error('Connection error:', err);
        process.exit(1);
    });
