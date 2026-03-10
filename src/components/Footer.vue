<template>
    <footer>
        <div class="container">
            <p>&copy; 2025 Arthur Guillaume. Tous droits réservés.</p>
            <div class="footer-links">
                <a href="https://github.com/guiarthur7" target="_blank">GitHub</a>
                <a href="https://www.linkedin.com/in/arthur-guillaume-39b12633b/" target="_blank">LinkedIn</a>
                <a href="https://www.instagram.com/arthur_gj/" target="_blank">Instagram</a>
            </div>
        </div>
    </footer>
</template>

<style scoped>
footer {
    background-color: #8b5cf6;
    color: white;
    padding: 40px 20px;
    margin-top: auto;
    width: 100%;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    text-align: center;
}

.container p {
    margin: 0 0 20px 0;
    font-size: 1rem;
    color: white;
}

.footer-links {
    display: flex;
    justify-content: center;
    gap: 30px;
    flex-wrap: wrap;
}

.footer-links a {
    color: white;
    text-decoration: none;
    font-size: 1rem;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: 4px;
    transition: all 0.3s ease;
}

.footer-links a:hover {
    color: #8b5cf6;
    background-color: rgba(139, 92, 246, 0.1);
    transform: translateY(-2px);
}
</style>