import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app'; // <--- Change 'App' to 'AppComponent'
import { config } from './app/app.config.server';

const bootstrap = () => bootstrapApplication(AppComponent, config); // <--- Change 'App' to 'AppComponent'

export default bootstrap;
