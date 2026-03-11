// Importing the 'expect' function from the 'chai' library to perform assertions
const { expect } = require('chai');

// Importing the NumbersValidator class from the relative path '../app/numbers-validator'
// so we can test its methods.
const NumbersValidator = require('../../app/numbers-validator');

// 'describe' is used to group related tests together into a test suite.
// Here, it describes a suite of tests for the 'isNumberEven' method of NumbersValidator class.
describe('isNumberEven', () => {
  // Declaring a variable 'validator' outside of the 'beforeEach' and 'it' blocks
  // to make it accessible throughout this describe block.
  let validator;

  // 'beforeEach' is a hook that runs before each test ('it' block) within this 'describe' block.
  // It's usually used for setting up the test environment.
  beforeEach(() => {
    // Instantiates a new NumbersValidator object before each test and assigns it to 'validator'
    validator = new NumbersValidator();
  });

  // 'afterEach' is a hook that runs after each test. It is often used for cleanup activities.
  afterEach(() => {
    // Sets the validator variable to null to clean up memory after each test
    validator = null;
  });

  // 'it' is used for individual test cases - it includes the actual test.
  // The string argument describes what the test should do.

  //even number
  it('should return true if number is even', () => {
    // Using 'expect' to assert that the 'isNumberEven' method returns true when
    // passed the even number 4. The '.to.be.equal(true)' is the actual assertion check.
    expect(validator.isNumberEven(4)).to.be.equal(true);
  });
  //negative even number
  it('should return true if negative number is even', () => {
    // Using 'expect' to assert that the 'isNumberEven' method returns true when
    // passed the even number 4. The '.to.be.equal(true)' is the actual assertion check.
    expect(validator.isNumberEven(-4)).to.be.equal(true);
  });
  //odd number
  it('should return false if number is odd', ()=> {
    expect(validator.isNumberEven(5)).to.be.equal(false);
  });
  //negative odd number
  it('should return false if negative number is odd', ()=> {
    expect(validator.isNumberEven(-5)).to.be.equal(false);
  });
  //error-string
  it('should return error if not a number', ()=> {
    expect(() => validator.isNumberEven("hello")).to.throw();
  });

  //even number from array

  //tömb páros számok tömbjét adja vissza
  it('should return even numbers of the array', ()=> {
    expect(validator.getEvenNumbersFromArray([2,4,3])).to.deep.equal([2,4]);
  });
  //nincs páros szám, üres tömböt ad vissza
  it('should return empty array', ()=> {
    expect(validator.getEvenNumbersFromArray([1,5,3])).to.deep.equal([]);
  });
  //tömbben nem számok vannak
  it('should return error if the array does not contain number', ()=> {
    expect(() => validator.getEvenNumbersFromArray(["hello", "a"])).to.throw();
  });
  //a tömbben részben nem számok vannak
  it('should return error if the array does not contain only number', ()=> {
    expect(() => validator.getEvenNumbersFromArray(["hello", 1])).to.throw();
  });

  //nem tömb lett megadva
  it('should return error if not an array', ()=> {
    expect(() => validator.getEvenNumbersFromArray(5)).to.throw();
  });

  //minden elem szám

  it('should return true if every item is number in array', ()=> {
    expect(validator.isAllNumbers([1, 2])).to.be.equal(true);
  });
  //nem minden elem szám
  it('should return false if not every item is number in array', ()=> {
    expect(validator.isAllNumbers([1, "hello"])).to.be.equal(false);
  });
  //nem tömb
  it('should return error if not an array', ()=> {
    expect(() => validator.isAllNumbers(5)).to.throw();
  });

  //Integer vizsgálat

  it('should return true if n is integer number', ()=> {
    expect(validator.isInteger(1)).to.be.equal(true);
  });
  //nem szám
  it('should return false if type is number but not integer', ()=> {
    expect(validator.isInteger(0.0000154e2)).to.be.equal(false);
  });
  //nem tömb
  it('should return error if not a number type', ()=> {
    expect(() => validator.isInteger([1])).to.throw();
  });

  // Additional tests would follow for different test cases, such as testing if an odd number
  // returns false or if passing a non-number throws an error.
});
