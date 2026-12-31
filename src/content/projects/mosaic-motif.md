---
title: "Mosaic Motif"
summary: "Python GUI visualizing the Mosaic Browsing problem from the 45th ICPC World Finals (Problem G) using PySimpleGUI, OpenCV, and NumPy."
category: "Interactive"
year: "2024"
stack: ["Python", "PySimpleGUI", "OpenCV", "NumPy"]
featured: false
order: 6
repoUrl: "https://github.com/gjaynir0508/mosiac-motif"
impact: "Interactive ICPC World Finals visualizer"
---

## Overview

A visual explorer built in **Python** for the **Mosaic Browsing** problem from the **45th ICPC World Finals (Problem G)**. The project focuses on making motif matching easy to inspect visually rather than only outputting coordinates in a terminal.

## How It Works

- Built the interactive desktop interface using **PySimpleGUI** (windows, controls, input fields) and rendered mosaic grids and highlighted match regions with **OpenCV** and **NumPy**.
- Includes both standard (**Mosaic Motif**) and **Mosaic Motif Colourful** modes.
- Uses an intentional naive `O(n²)` nested-loop matcher so every candidate region can be visualized directly (while noting Fast Fourier Transform + string matching as the optimal theoretical approach).

## Running Locally

Install `pysimplegui`, `opencv-python`, and `numpy`, then launch `gui.py` from the repository root or either variant folder. A demo video (`mosaic-browsing.mp4`) is included in the repository.
