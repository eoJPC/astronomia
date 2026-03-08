import * as vscode from "vscode";
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {
    let disposable = vscode.commands.registerCommand('astronomy.openPanel', () => {
        const panel = vscode.window.createWebviewPanel(
            'astronomyViewer',
            'Astronomy Explorer',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                localResourcesRoots: [vscode.Uri.file(path.join(context.extensionPath, 'media'))]
            }
        );

        const styleUri = panel.webview.asWebviewUri(
            vscode.Uri.file(path.join(context.extensionPath, 'media', 'style.css'))
        );
        const scriptUri = panel.webview.asWebviewUri(
            vscode.Uri.file(path.join(context.extensionPath, 'media', 'script.js'))
        );

        panel.webview.html = getWebviewContent(styleUri, scriptUri);
    });

    context.subscriptions.push(disposable);
}

function getWebviewContent(styleUri: vscode.Uri, scriptUri: vscode.Uri): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Astronomy Explorer</title>
    <link rel="stylesheet" href="${styleUri}">
</head>
<body>
    <div class="universe">
        <div class="stars-background"></div>
        <div class="container">
            <header class="header">
                <h1 class="title">🌌 Astronomy Explorer</h1>
                <p class="subtitle">Discover the Wonders of Space</p>
            </header>

            <nav class="navbar">
                <button class="nav-btn active" data-section="dashboard">Dashboard</button>
                <button class="nav-btn" data-section="planets">Planets</button>
                <button class="nav-btn" data-section="constellations">Constellations</button>
                <button class="nav-btn" data-section="events">Events</button>
            </nav>

            <main class="main-content">
                <section id="dashboard" class="section active">
                    <div class="dashboard-grid">
                        <div class="card solar-system-card">
                            <h2>Solar System</h2>
                            <div class="solar-system">
                                <div class="sun"></div>
                                <div class="orbit orbit-1">
                                    <div class="planet mercury"></div>
                                </div>
                                <div class="orbit orbit-2">
                                    <div class="planet venus"></div>
                                </div>
                                <div class="orbit orbit-3">
                                    <div class="planet earth"></div>
                                </div>
                                <div class="orbit orbit-4">
                                    <div class="planet mars"></div>
                                </div>
                                <div class="orbit orbit-5">
                                    <div class="planet jupiter"></div>
                                </div>
                                <div class="orbit orbit-6">
                                    <div class="planet saturn">
                                        <div class="ring"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="card stats-card">
                            <h3>Current Astronomy Data</h3>
                            <div class="stat-item">
                                <span class="stat-label">Sun's Surface Temp:</span>
                                <span class="stat-value">5,500°C</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-label">Earth's Distance from Sun:</span>
                                <span class="stat-value">149.6M km</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-label">Moon's Distance from Earth:</span>
                                <span class="stat-value">384,400 km</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-label">Observable Universe Age:</span>
                                <span class="stat-value">13.8 Billion Years</span>
                            </div>
                        </div>

                        <div class="card timeline-card">
                            <h3>Astronomical Timeline</h3>
                            <div class="timeline">
                                <div class="timeline-item">
                                    <div class="timeline-marker"></div>
                                    <div class="timeline-content">
                                        <h4>Big Bang</h4>
                                        <p>13.8 billion years ago</p>
                                    </div>
                                </div>
                                <div class="timeline-item">
                                    <div class="timeline-marker"></div>
                                    <div class="timeline-content">
                                        <h4>Sun Formation</h4>
                                        <p>4.6 billion years ago</p>
                                    </div>
                                </div>
                                <div class="timeline-item">
                                    <div class="timeline-marker"></div>
                                    <div class="timeline-content">
                                        <h4>Earth Formation</h4>
                                        <p>4.5 billion years ago</p>
                                    </div>
                                </div>
                                <div class="timeline-item">
                                    <div class="timeline-marker"></div>
                                    <div class="timeline-content">
                                        <h4>Life Begins</h4>
                                        <p>3.8 billion years ago</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="planets" class="section">
                    <div class="planets-grid">
                        <div class="planet-card" data-planet="mercury">
                            <div class="planet-visual mercury-visual"></div>
                            <h3>Mercury</h3>
                            <p class="planet-info">The smallest planet and closest to the Sun</p>
                            <div class="planet-details hidden">
                                <p><strong>Distance:</strong> 57.9M km</p>
                                <p><strong>Diameter:</strong> 4,879 km</p>
                                <p><strong>Day Length:</strong> 59 Earth days</p>
                            </div>
                        </div>

                        <div class="planet-card" data-planet="venus">
                            <div class="planet-visual venus-visual"></div>
                            <h3>Venus</h3>
                            <p class="planet-info">The hottest planet in our solar system</p>
                            <div class="planet-details hidden">
                                <p><strong>Distance:</strong> 108.2M km</p>
                                <p><strong>Diameter:</strong> 12,104 km</p>
                                <p><strong>Surface Temp:</strong> 464°C</p>
                            </div>
                        </div>

                        <div class="planet-card" data-planet="earth">
                            <div class="planet-visual earth-visual"></div>
                            <h3>Earth</h3>
                            <p class="planet-info">Our home planet, the only known world with life</p>
                            <div class="planet-details hidden">
                                <p><strong>Distance:</strong> 149.6M km</p>
                                <p><strong>Diameter:</strong> 12,742 km</p>
                                <p><strong>Moons:</strong> 1</p>
                            </div>
                        </div>

                        <div class="planet-card" data-planet="mars">
                            <div class="planet-visual mars-visual"></div>
                            <h3>Mars</h3>
                            <p class="planet-info">The red planet, focus of future exploration</p>
                            <div class="planet-details hidden">
                                <p><strong>Distance:</strong> 227.9M km</p>
                                <p><strong>Diameter:</strong> 6,779 km</p>
                                <p><strong>Moons:</strong> 2</p>
                            </div>
                        </div>

                        <div class="planet-card" data-planet="jupiter">
                            <div class="planet-visual jupiter-visual"></div>
                            <h3>Jupiter</h3>
                            <p class="planet-info">The largest planet, a gas giant</p>
                            <div class="planet-details hidden">
                                <p><strong>Distance:</strong> 778.5M km</p>
                                <p><strong>Diameter:</strong> 139,820 km</p>
                                <p><strong>Moons:</strong> 95</p>
                            </div>
                        </div>

                        <div class="planet-card" data-planet="saturn">
                            <div class="planet-visual saturn-visual"></div>
                            <h3>Saturn</h3>
                            <p class="planet-info">Known for its magnificent ring system</p>
                            <div class="planet-details hidden">
                                <p><strong>Distance:</strong> 1,434M km</p>
                                <p><strong>Diameter:</strong> 116,460 km</p>
                                <p><strong>Moons:</strong> 146</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="constellations" class="section">
                    <div class="constellations-grid">
                        <div class="constellation-card">
                            <div class="constellation-visual orion"></div>
                            <h3>Orion</h3>
                            <p>The Hunter - One of the most recognizable constellations</p>
                            <button class="learn-btn">Learn More</button>
                        </div>

                        <div class="constellation-card">
                            <div class="constellation-visual ursa-major"></div>
                            <h3>Ursa Major</h3>
                            <p>The Great Bear - Contains the famous Big Dipper</p>
                            <button class="learn-btn">Learn More</button>
                        </div>

                        <div class="constellation-card">
                            <div class="constellation-visual cassiopeia"></div>
                            <h3>Cassiopeia</h3>
                            <p>The Queen - Named after a mythical queen</p>
                            <button class="learn-btn">Learn More</button>
                        </div>

                        <div class="constellation-card">
                            <div class="constellation-visual pegasus"></div>
                            <h3>Pegasus</h3>
                            <p>The Winged Horse - A prominent autumn constellation</p>
                            <button class="learn-btn">Learn More</button>
                        </div>
                    </div>
                </section>

                <section id="events" class="section">
                    <div class="events-list">
                        <div class="event-card upcoming">
                            <div class="event-date">March 15, 2026</div>
                            <h3>Lunar Eclipse</h3>
                            <p>A partial lunar eclipse will be visible from most of the world.</p>
                            <div class="event-tags">
                                <span class="tag">Visible</span>
                                <span class="tag">Night</span>
                            </div>
                        </div>

                        <div class="event-card upcoming">
                            <div class="event-date">April 22, 2026</div>
                            <h3>Lyrid Meteor Shower</h3>
                            <p>Annual meteor shower with peak activity rates of up to 18 meteors per hour.</p>
                            <div class="event-tags">
                                <span class="tag">Meteor Shower</span>
                                <span class="tag">Peak</span>
                            </div>
                        </div>

                        <div class="event-card upcoming">
                            <div class="event-date">May 26, 2026</div>
                            <h3>Total Lunar Eclipse</h3>
                            <p>A dramatic total lunar eclipse visible from Europe, Africa, and Asia.</p>
                            <div class="event-tags">
                                <span class="tag">Total</span>
                                <span class="tag">Rare</span>
                            </div>
                        </div>

                        <div class="event-card upcoming">
                            <div class="event-date">June 21, 2026</div>
                            <h3>Summer Solstice</h3>
                            <p>The longest day of the year in the Northern Hemisphere.</p>
                            <div class="event-tags">
                                <span class="tag">Solstice</span>
                                <span class="tag">Seasonal</span>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer class="footer">
                <p>✨ Explore the infinite cosmos with Astronomy Explorer ✨</p>
            </footer>
        </div>
    </div>

    <script src="${scriptUri}"></script>
</body>
</html>`;
}

export function deactivate() {}