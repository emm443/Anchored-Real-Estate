
// ========================================
// ANCHORED REAL ESTATE OFFLINE DATABASE
// Uses IndexedDB - no external database
// ========================================

const AnchoredDB = (() => {
    const DB_NAME = "AnchoredRealEstateDB";
    const DB_VERSION = 1;

    let db;

    function openDatabase() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (event) => {
                const database = event.target.result;

                if (!database.objectStoreNames.contains("properties")) {
                    database.createObjectStore("properties", {
                        keyPath: "id"
                    });
                }

                if (!database.objectStoreNames.contains("enquiries")) {
                    const enquiryStore = database.createObjectStore(
                        "enquiries",
                        {
                            keyPath: "id",
                            autoIncrement: true
                        }
                    );

                    enquiryStore.createIndex(
                        "createdAt",
                        "createdAt",
                        { unique: false }
                    );
                }
            };

            request.onsuccess = () => {
                db = request.result;
                resolve(db);
            };

            request.onerror = () => reject(request.error);
        });
    }

    function getAll(storeName) {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, "readonly");
            const request = transaction.objectStore(storeName).getAll();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    function save(storeName, data) {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, "readwrite");
            const request = transaction.objectStore(storeName).put(data);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    function remove(storeName, id) {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, "readwrite");
            const request = transaction.objectStore(storeName).delete(id);

            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    }

    // Sample property listings
    async function seedProperties() {
        const existing = await getAll("properties");

        if (existing.length > 0) return;

        const properties = [
            {
                id: "property-1",
                title: "Modern Luxury Home",
                location: "Port Harcourt, Rivers State",
                price: 85000000,
                category: "FOR SALE",
                image: "house1.jpg.jpg",
                description: "A beautiful modern luxury home."
            },
            {
                id: "property-2",
                title: "Contemporary Apartment",
                location: "GRA, Port Harcourt",
                price: 3500000,
                category: "FOR RENT",
                image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
                description: "A contemporary residential apartment.",
                priceLabel: "₦3,500,000 / year"
            },
            {
                id: "property-3",
                title: "Elegant Family Residence",
                location: "Lekki, Lagos",
                price: 120000000,
                category: "FOR SALE",
                image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
                description: "An elegant family residence."
            }
        ];

        for (const property of properties) {
            await save("properties", property);
        }
    }

    return {
        init: async () => {
            await openDatabase();
            await seedProperties();
            return true;
        },

        getProperties: () => getAll("properties"),

        addProperty: (property) => save("properties", property),

        deleteProperty: (id) => remove("properties", id),

        saveEnquiry: (enquiry) => save("enquiries", {
            ...enquiry,
            createdAt: new Date().toISOString()
        }),

        getEnquiries: () => getAll("enquiries"),

        deleteEnquiry: (id) => remove("enquiries", id)
    };
})();
