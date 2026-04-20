import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { AppComponent } from './app/app'; // Ensure this matches your file name
import { config } from './app/app.config.server';

// The 'context' argument is mandatory for Angular SSR to initialize the platform
const bootstrap = (context: BootstrapContext) => bootstrapApplication(AppComponent, {
  ...config,
  ...context // Spread the context into the application config
});

export default bootstrap;
