const Book = require("../models/Book");

// Add Book
exports.createBook = async(req,res)=>{
try{

const book = await Book.create(req.body);

res.status(201).json(book);

}
catch(err){
res.status(400).json({message:err.message});
}
};

// Get all books
exports.getBooks = async(req,res)=>{
try{

const books = await Book.find();

res.status(200).json(books);

}
catch(err){
res.status(500).json({message:err.message});
}
};

// Get book by ID
exports.getBookById = async(req,res)=>{
try{

const book = await Book.findById(req.params.id);

if(!book){
return res.status(404).json({message:"Book not found"});
}

res.status(200).json(book);

}
catch(err){
res.status(500).json({message:err.message});
}
};

// Update book
exports.updateBook = async(req,res)=>{
try{

const book = await Book.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.status(200).json(book);

}
catch(err){
res.status(400).json({message:err.message});
}
};

// Delete book
exports.deleteBook = async(req,res)=>{
try{

await Book.findByIdAndDelete(req.params.id);

res.status(200).json({message:"Book deleted"});

}
catch(err){
res.status(500).json({message:err.message});
}
};

// Search by title
exports.searchBook = async(req,res)=>{
try{

const books = await Book.find({
title:{$regex:req.query.title,$options:"i"}
});

res.status(200).json(books);

}
catch(err){
res.status(500).json({message:err.message});
}
};