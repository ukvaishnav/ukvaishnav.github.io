TEACHING-SECTION WEBSITE UPDATE
===============================

This package adds a complete PDF-first teaching section for:

  1. Advanced Statistical Mechanics (Aug-Dec 2022)
  2. Introduction to Quantum Information (Spring 2023)
  3. Elasticity and Fluid Mechanics (Aug-Nov 2023)

It contains 18 compiled PDFs: assignments, examinations, selected solutions,
and a quiz collection. The pages identify Umesh Kumar's role as Teaching
Assistant and attribute the courses to the instructors named in the supplied
materials. Obsolete student-submission email addresses have been removed from
the public copy of the Advanced Statistical Mechanics examination.

INSTALLATION
------------

1. Commit or back up your current website.
2. Extract this ZIP.
3. Copy everything inside this folder into the root of your Jekyll repository.
4. Allow the matching teaching.md and _teaching files to be replaced.
5. This package does not replace assets/css, assets/js, your header, or logo.
6. Rebuild locally:

     bundle exec jekyll clean
     bundle exec jekyll serve --livereload --port 4001

7. Open http://localhost:4001/teaching/ and inspect all three course pages.

COURSE NOTES
------------

The Advanced Statistical Mechanics page links to the existing statistical-
mechanics notes. Dedicated Quantum Information and Elasticity and Fluid
Mechanics notes are marked "Planned" until their PDFs are written.

MAINTENANCE
-----------

Shared course-page styling lives in:

  _includes/teaching-course-styles.html

Course text and PDF rows live in:

  _teaching/01-advanced-statistical-mechanics.md
  _teaching/02-introduction-to-quantum-information.md
  _teaching/03-elasticity-and-fluid-mechanics.md

The downloadable files live under:

  assets/teaching/

