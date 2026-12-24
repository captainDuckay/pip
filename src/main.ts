import { provideBrowserGlobalErrorListeners } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Pip } from './app/pip';

bootstrapApplication(Pip, { providers: [provideBrowserGlobalErrorListeners()] }).catch((error) =>
  console.error(error),
);
