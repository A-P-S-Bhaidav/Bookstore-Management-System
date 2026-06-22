const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const User = require('../models/User');
const Book = require('../models/Book');
const Order = require('../models/Order');

const books = [
  // Fiction (4 books)
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 14.99,
    genre: 'Fiction',
    stock: 30,
    isbn: '978-0743273565',
    description: 'A masterpiece of American fiction set in the Jazz Age, exploring themes of wealth, love, and the elusive American Dream through the eyes of narrator Nick Carraway.',
    imageUrl: 'https://picsum.photos/seed/978-0743273565/400/600',
    rating: 4.5,
    numReviews: 245,
    featured: true,
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    price: 12.99,
    genre: 'Fiction',
    stock: 45,
    isbn: '978-0061120084',
    description: 'A Pulitzer Prize-winning novel about racial injustice in the American South, seen through the innocent eyes of young Scout Finch as her father defends a wrongly accused man.',
    imageUrl: 'https://picsum.photos/seed/978-0061120084/400/600',
    rating: 4.8,
    numReviews: 512,
    featured: true,
  },
  {
    title: '1984',
    author: 'George Orwell',
    price: 11.99,
    genre: 'Fiction',
    stock: 38,
    isbn: '978-0451524935',
    description: 'A dystopian novel set in a totalitarian society ruled by Big Brother, where truth is manipulated and individual freedom is suppressed. A chilling warning about the dangers of absolute power.',
    imageUrl: 'https://picsum.photos/seed/978-0451524935/400/600',
    rating: 4.7,
    numReviews: 389,
    featured: true,
  },
  {
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    price: 10.99,
    genre: 'Fiction',
    stock: 25,
    isbn: '978-0316769488',
    description: 'The iconic story of teenage alienation and rebellion, following Holden Caulfield through a few days of wandering New York City after being expelled from prep school.',
    imageUrl: 'https://picsum.photos/seed/978-0316769488/400/600',
    rating: 4.1,
    numReviews: 198,
    featured: false,
  },
  // Non-Fiction (3 books)
  {
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    price: 18.99,
    genre: 'Non-Fiction',
    stock: 35,
    isbn: '978-0062316097',
    description: 'A sweeping narrative of human history from the Stone Age to the Silicon Age, examining how Homo sapiens came to dominate the Earth through cognitive, agricultural, and scientific revolutions.',
    imageUrl: 'https://picsum.photos/seed/978-0062316097/400/600',
    rating: 4.6,
    numReviews: 467,
    featured: true,
  },
  {
    title: 'Educated',
    author: 'Tara Westover',
    price: 16.99,
    genre: 'Non-Fiction',
    stock: 28,
    isbn: '978-0399590504',
    description: 'A memoir of a woman who grew up in a survivalist family in rural Idaho and went on to earn a PhD from Cambridge, exploring the transformative power of education.',
    imageUrl: 'https://picsum.photos/seed/978-0399590504/400/600',
    rating: 4.7,
    numReviews: 320,
    featured: false,
  },
  {
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    price: 17.99,
    genre: 'Non-Fiction',
    stock: 22,
    isbn: '978-0374533557',
    description: 'Nobel laureate Daniel Kahneman explores the two systems that drive the way we think—fast intuitive thinking and slow deliberate thinking—and reveals how cognitive biases shape our decisions.',
    imageUrl: 'https://picsum.photos/seed/978-0374533557/400/600',
    rating: 4.5,
    numReviews: 287,
    featured: false,
  },
  // Science (3 books)
  {
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    price: 15.99,
    genre: 'Science',
    stock: 20,
    isbn: '978-0553380163',
    description: 'Hawking explores cosmological concepts including the Big Bang, black holes, and the nature of time itself, making complex physics accessible to the general reader.',
    imageUrl: 'https://picsum.photos/seed/978-0553380163/400/600',
    rating: 4.4,
    numReviews: 356,
    featured: true,
  },
  {
    title: 'The Selfish Gene',
    author: 'Richard Dawkins',
    price: 13.99,
    genre: 'Science',
    stock: 18,
    isbn: '978-0198788607',
    description: 'A revolutionary look at evolution from the gene\'s point of view, introducing the concept of the "selfish gene" and the idea that living organisms are survival machines for their genes.',
    imageUrl: 'https://picsum.photos/seed/978-0198788607/400/600',
    rating: 4.3,
    numReviews: 189,
    featured: false,
  },
  {
    title: 'Cosmos',
    author: 'Carl Sagan',
    price: 16.99,
    genre: 'Science',
    stock: 15,
    isbn: '978-0345539434',
    description: 'Carl Sagan takes readers on a breathtaking journey through the universe, from the tiniest atomic structures to the vast expanse of space, weaving together science, philosophy, and history.',
    imageUrl: 'https://picsum.photos/seed/978-0345539434/400/600',
    rating: 4.6,
    numReviews: 278,
    featured: false,
  },
  // Technology (3 books)
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    price: 39.99,
    genre: 'Technology',
    stock: 40,
    isbn: '978-0132350884',
    description: 'A handbook of agile software craftsmanship that teaches developers how to write readable, maintainable, and elegant code. Essential reading for every professional programmer.',
    imageUrl: 'https://picsum.photos/seed/978-0132350884/400/600',
    rating: 4.5,
    numReviews: 534,
    featured: true,
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    price: 49.99,
    genre: 'Technology',
    stock: 30,
    isbn: '978-0135957059',
    description: 'A timeless guide to software development that covers everything from personal responsibility and career development to architectural techniques for keeping code flexible and easy to maintain.',
    imageUrl: 'https://picsum.photos/seed/978-0135957059/400/600',
    rating: 4.7,
    numReviews: 412,
    featured: true,
  },
  {
    title: 'Design Patterns',
    author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',
    price: 44.99,
    genre: 'Technology',
    stock: 20,
    isbn: '978-0201633610',
    description: 'The seminal work on software design patterns by the "Gang of Four," describing 23 classic patterns that solve common design problems in object-oriented software development.',
    imageUrl: 'https://picsum.photos/seed/978-0201633610/400/600',
    rating: 4.3,
    numReviews: 301,
    featured: false,
  },
  // History (3 books)
  {
    title: 'Guns, Germs, and Steel',
    author: 'Jared Diamond',
    price: 17.99,
    genre: 'History',
    stock: 25,
    isbn: '978-0393354324',
    description: 'A Pulitzer Prize-winning account of why certain civilizations rose to dominate the world, examining the roles of geography, agriculture, and technology in shaping human destiny.',
    imageUrl: 'https://picsum.photos/seed/978-0393354324/400/600',
    rating: 4.4,
    numReviews: 267,
    featured: false,
  },
  {
    title: 'The Silk Roads',
    author: 'Peter Frankopan',
    price: 19.99,
    genre: 'History',
    stock: 15,
    isbn: '978-1101912379',
    description: 'A radical new history of the world that shifts focus from the West to the ancient trade routes connecting East and West, revealing the true engines of global civilization.',
    imageUrl: 'https://picsum.photos/seed/978-1101912379/400/600',
    rating: 4.5,
    numReviews: 198,
    featured: false,
  },
  {
    title: 'SPQR: A History of Ancient Rome',
    author: 'Mary Beard',
    price: 16.99,
    genre: 'History',
    stock: 20,
    isbn: '978-1631492228',
    description: 'A vivid and engaging history of Rome spanning a thousand years, from its mythical foundation to the extension of citizenship to all free inhabitants of the empire in 212 CE.',
    imageUrl: 'https://picsum.photos/seed/978-1631492228/400/600',
    rating: 4.3,
    numReviews: 156,
    featured: false,
  },
  // Biography (2 books)
  {
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    price: 19.99,
    genre: 'Biography',
    stock: 30,
    isbn: '978-1451648539',
    description: 'The definitive biography of Apple co-founder Steve Jobs, based on more than forty interviews with Jobs himself and interviews with family, friends, colleagues, and competitors.',
    imageUrl: 'https://picsum.photos/seed/978-1451648539/400/600',
    rating: 4.6,
    numReviews: 421,
    featured: false,
  },
  {
    title: 'Becoming',
    author: 'Michelle Obama',
    price: 18.99,
    genre: 'Biography',
    stock: 35,
    isbn: '978-1524763138',
    description: 'Michelle Obama invites readers into her world, chronicling her experiences from childhood on the South Side of Chicago to her years as First Lady of the United States.',
    imageUrl: 'https://picsum.photos/seed/978-1524763138/400/600',
    rating: 4.7,
    numReviews: 389,
    featured: true,
  },
  // Fantasy (3 books)
  {
    title: 'The Name of the Wind',
    author: 'Patrick Rothfuss',
    price: 15.99,
    genre: 'Fantasy',
    stock: 40,
    isbn: '978-0756404741',
    description: 'The riveting first-person narrative of Kvothe, an adventurer and musician, who grows to be the most notorious wizard his world has ever seen in this epic fantasy tale.',
    imageUrl: 'https://picsum.photos/seed/978-0756404741/400/600',
    rating: 4.6,
    numReviews: 345,
    featured: false,
  },
  {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    price: 12.99,
    genre: 'Fantasy',
    stock: 50,
    isbn: '978-0547928227',
    description: 'The classic prelude to The Lord of the Rings, following the reluctant hobbit Bilbo Baggins on an unexpected journey with a company of dwarves to reclaim a lost treasure guarded by a dragon.',
    imageUrl: 'https://picsum.photos/seed/978-0547928227/400/600',
    rating: 4.7,
    numReviews: 678,
    featured: true,
  },
  {
    title: 'A Game of Thrones',
    author: 'George R.R. Martin',
    price: 14.99,
    genre: 'Fantasy',
    stock: 35,
    isbn: '978-0553573404',
    description: 'The first volume in the epic fantasy series A Song of Ice and Fire, set in a world of political intrigue, warfare, and supernatural threats where noble families vie for the Iron Throne.',
    imageUrl: 'https://picsum.photos/seed/978-0553573404/400/600',
    rating: 4.5,
    numReviews: 523,
    featured: false,
  },
  // Mystery (3 books)
  {
    title: 'The Girl with the Dragon Tattoo',
    author: 'Stieg Larsson',
    price: 14.99,
    genre: 'Mystery',
    stock: 25,
    isbn: '978-0307454546',
    description: 'A gripping mystery combining a journalist\'s investigation into a decades-old disappearance with the story of Lisbeth Salander, a brilliant but troubled hacker.',
    imageUrl: 'https://picsum.photos/seed/978-0307454546/400/600',
    rating: 4.4,
    numReviews: 367,
    featured: false,
  },
  {
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    price: 13.99,
    genre: 'Mystery',
    stock: 30,
    isbn: '978-0307588371',
    description: 'A dark and twisty psychological thriller about a marriage gone terribly wrong, told through alternating perspectives that keep readers guessing until the shocking conclusion.',
    imageUrl: 'https://picsum.photos/seed/978-0307588371/400/600',
    rating: 4.2,
    numReviews: 298,
    featured: false,
  },
  {
    title: 'The Da Vinci Code',
    author: 'Dan Brown',
    price: 11.99,
    genre: 'Mystery',
    stock: 45,
    isbn: '978-0307474278',
    description: 'Harvard symbologist Robert Langdon is called to the Louvre Museum to examine a series of cryptic clues hidden in the works of Leonardo da Vinci, leading to a centuries-old secret.',
    imageUrl: 'https://picsum.photos/seed/978-0307474278/400/600',
    rating: 4.0,
    numReviews: 456,
    featured: false,
  },
  // Romance (2 books)
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    price: 9.99,
    genre: 'Romance',
    stock: 40,
    isbn: '978-0141439518',
    description: 'The timeless tale of Elizabeth Bennet and Mr. Darcy, exploring themes of love, class, and personal growth in Regency-era England with Austen\'s signature wit and social commentary.',
    imageUrl: 'https://picsum.photos/seed/978-0141439518/400/600',
    rating: 4.7,
    numReviews: 534,
    featured: false,
  },
  {
    title: 'The Notebook',
    author: 'Nicholas Sparks',
    price: 12.99,
    genre: 'Romance',
    stock: 20,
    isbn: '978-1455582877',
    description: 'A beautiful love story about Noah and Allie, whose passionate romance is tested by the forces of class difference and war, proving that true love can endure anything.',
    imageUrl: 'https://picsum.photos/seed/978-1455582877/400/600',
    rating: 4.3,
    numReviews: 256,
    featured: false,
  },
  // Self-Help (2 books)
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 16.99,
    genre: 'Self-Help',
    stock: 50,
    isbn: '978-0735211292',
    description: 'A proven framework for building good habits and breaking bad ones, showing how tiny changes in behavior can lead to remarkable results through the compound effect of small improvements.',
    imageUrl: 'https://picsum.photos/seed/978-0735211292/400/600',
    rating: 4.8,
    numReviews: 678,
    featured: true,
  },
  {
    title: 'The 7 Habits of Highly Effective People',
    author: 'Stephen R. Covey',
    price: 15.99,
    genre: 'Self-Help',
    stock: 35,
    isbn: '978-1982137274',
    description: 'A principle-centered approach for solving personal and professional problems, presenting a step-by-step pathway for living with fairness, integrity, honesty, and human dignity.',
    imageUrl: 'https://picsum.photos/seed/978-1982137274/400/600',
    rating: 4.5,
    numReviews: 445,
    featured: false,
  },
  // Children (2 books)
  {
    title: 'Charlotte\'s Web',
    author: 'E.B. White',
    price: 9.99,
    genre: 'Children',
    stock: 40,
    isbn: '978-0064400558',
    description: 'The beloved classic about the friendship between a pig named Wilbur and a spider named Charlotte, who saves Wilbur\'s life by weaving words into her web. A tale of loyalty and love.',
    imageUrl: 'https://picsum.photos/seed/978-0064400558/400/600',
    rating: 4.8,
    numReviews: 612,
    featured: false,
  },
  {
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    price: 12.99,
    genre: 'Children',
    stock: 50,
    isbn: '978-0590353427',
    description: 'The enchanting first book in the Harry Potter series, introducing young Harry Potter as he discovers he is a wizard and begins his magical education at Hogwarts School of Witchcraft and Wizardry.',
    imageUrl: 'https://picsum.photos/seed/978-0590353427/400/600',
    rating: 4.9,
    numReviews: 890,
    featured: true,
  },
  // Other (2 books)
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    price: 13.99,
    genre: 'Other',
    stock: 30,
    isbn: '978-0062315007',
    description: 'A magical fable about Santiago, an Andalusian shepherd boy who travels from Spain to the Egyptian desert in search of treasure and discovers the true riches of following one\'s heart.',
    imageUrl: 'https://picsum.photos/seed/978-0062315007/400/600',
    rating: 4.3,
    numReviews: 378,
    featured: false,
  },
  {
    title: 'The Art of War',
    author: 'Sun Tzu',
    price: 9.99,
    genre: 'Other',
    stock: 25,
    isbn: '978-1599869773',
    description: 'An ancient Chinese military treatise that has transcended warfare to become a classic guide to strategy, leadership, and conflict resolution applicable to business and everyday life.',
    imageUrl: 'https://picsum.photos/seed/978-1599869773/400/600',
    rating: 4.4,
    numReviews: 312,
    featured: false,
  },
];

const seedDB = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Book.deleteMany({});
    await Order.deleteMany({});
    console.log('Cleared existing data.');

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@bookstore.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log(`Created admin user: ${adminUser.email}`);

    // Create customer user
    const customerUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'customer123',
      role: 'customer',
    });
    console.log(`Created customer user: ${customerUser.email}`);

    // Create books
    const createdBooks = await Book.insertMany(books);
    console.log(`Created ${createdBooks.length} books.`);

    // Summary
    console.log('\n--- Seed Summary ---');
    console.log(`Users created: 2 (1 admin, 1 customer)`);
    console.log(`Books created: ${createdBooks.length}`);
    console.log(`Orders cleared: all`);
    console.log('\nAdmin login:    admin@bookstore.com / admin123');
    console.log('Customer login: john@example.com / customer123');
    console.log('--- Seeding Complete ---\n');

    process.exit(0);
  } catch (error) {
    console.error(`Seeding error: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
