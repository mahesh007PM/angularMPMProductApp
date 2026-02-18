import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Dashboard } from "./components/core/dashboard/dashboard";
import { Navbar } from "./components/core/navbar/navbar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, Dashboard, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
