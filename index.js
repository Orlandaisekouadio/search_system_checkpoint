class Contact {
  constructor(name, phone) {
    this.name = name;
    this.phone = phone;
  }
}

class Node {
  constructor(contact) {
    this.contact = contact;
    this.prev = null;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  append(contact) {
    const newNode = new Node(contact);
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
  }

  displayForward() {
    let current = this.head;
    while (current) {
      console.log(`${current.contact.name} - ${current.contact.phone}`);
      current = current.next;
    }
  }

  displayBackward() {
    let current = this.tail;
    while (current) {
      console.log(`${current.contact.name} - ${current.contact.phone}`);
      current = current.prev;
    }
  }

  searchKeyword(keyword) {
    const results = [];
    let current = this.head;

    while (current) {
      if (
        this.naiveSearch(
          current.contact.name.toLowerCase(),
          keyword.toLowerCase(),
        )
      ) {
        results.push(current.contact);
      }
      current = current.next;
    }

    return results;
  }

  naiveSearch(text, pattern) {
    const n = text.length;
    const m = pattern.length;

    for (let i = 0; i <= n - m; i++) {
      let match = true;

      for (let j = 0; j < m; j++) {
        if (text[i + j] !== pattern[j]) {
          match = false;
          break;
        }
      }

      if (match) return true;
    }

    return false;
  }
}

class ContactManager {
  constructor() {
    this.contactsList = new DoublyLinkedList();
    this.contactsMap = new Map(); // hash table
  }

  addContact(name, phone) {
    const contact = new Contact(name, phone);
    this.contactsList.append(contact);
    this.contactsMap.set(name.toLowerCase(), contact);
    console.log("Contact added.");
  }

  searchByName(name) {
    const contact = this.contactsMap.get(name.toLowerCase());
    if (contact) {
      console.log(`Found: ${contact.name} - ${contact.phone}`);
    } else {
      console.log("Contact not found.");
    }
  }

  searchByKeyword(keyword) {
    const results = this.contactsList.searchKeyword(keyword);
    if (results.length > 0) {
      results.forEach((c) => {
        console.log(`Match found: ${c.name} - ${c.phone}`);
      });
    } else {
      console.log("No matches found.");
    }
  }

  displayForward() {
    this.contactsList.displayForward();
  }

  displayBackward() {
    this.contactsList.displayBackward();
  }
}

// Simple CLI (Node.js)
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const manager = new ContactManager();

function showMenu() {
  console.log("\n1. Add Contact");
  console.log("2. Search by Keyword");
  console.log("3. Search by Exact Name");
  console.log("4. View All (Forward)");
  console.log("5. View All (Backward)");
  console.log("6. Exit");

  rl.question("Enter option: ", handleMenu);
}

function handleMenu(choice) {
  switch (choice) {
    case "1":
      rl.question("Name: ", (name) => {
        rl.question("Phone: ", (phone) => {
          manager.addContact(name, phone);
          showMenu();
        });
      });
      break;

    case "2":
      rl.question("Search keyword: ", (keyword) => {
        manager.searchByKeyword(keyword);
        showMenu();
      });
      break;

    case "3":
      rl.question("Search name: ", (name) => {
        manager.searchByName(name);
        showMenu();
      });
      break;

    case "4":
      manager.displayForward();
      showMenu();
      break;

    case "5":
      manager.displayBackward();
      showMenu();
      break;

    case "6":
      rl.close();
      break;

    default:
      console.log("Invalid option.");
      showMenu();
  }
}

showMenu();
