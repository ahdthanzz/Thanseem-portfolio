import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('Cybersecurity Portfolio End-to-End Interactions', () => {
  it('renders all major sections and required identity copy without console errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<App />);

    // Hero identity & prompt
    expect(screen.getAllByText(/thanseem@portfolio:~\$/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: /Hello, I'm Thanseem Ahamed\./i })).toBeInTheDocument();
    expect(screen.getByText(/Aspiring Cybersecurity Engineer/i)).toBeInTheDocument();

    // About verbatim statement & B.Tech education
    expect(
      screen.getByText(
        /I develop practical Linux-based networking tools and explore network security through hands-on projects, scripting and cybersecurity labs\./i
      )
    ).toBeInTheDocument();
    expect(screen.getAllByText(/University of Vocational Technology/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Ratmalana, Sri Lanka/i)).toBeInTheDocument();

    // Navigation items
    const primaryNav = screen.getByRole('navigation', { name: /Primary navigation/i });
    for (const label of ['Home', 'About', 'Skills', 'Projects', 'RT CYBER', 'Labs', 'Learning', 'Contact']) {
      expect(within(primaryNav).getByRole('link', { name: label })).toBeInTheDocument();
    }

    // Labs authorized environment disclaimer & 7 labs
    expect(screen.getByText(/Authorized Lab Environments Only/i)).toBeInTheDocument();
    expect(screen.getByText(/Nmap Network Scanning/i)).toBeInTheDocument();
    expect(screen.getByText(/Web Application Security Testing/i)).toBeInTheDocument();

    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('switches hero terminal tabs and opens/closes configurable CV notice', () => {
    render(<App />);

    // Switch terminal tab to focus.txt
    const focusTab = screen.getByRole('button', { name: 'focus.txt' });
    fireEvent.click(focusTab);
    expect(screen.getByText(/cat ~\/learning-focus\.txt/i)).toBeInTheDocument();

    // Click Download CV -> configurable modal notice opens and closes
    const cvButtons = screen.getAllByRole('button', { name: /Download CV/i });
    fireEvent.click(cvButtons[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/CV File Not Yet Attached/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Got it/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('filters technical skills cleanly without fake percentages', () => {
    render(<App />);

    const skillsSection = document.getElementById('skills')!;
    expect(skillsSection).toBeInTheDocument();

    // Ensure no percentage symbols appear in skills section
    expect(skillsSection.textContent).not.toMatch(/\d+%/);

    // Filter to Currently Learning -> OWASP Top 10 stays visible, TCP/IP is filtered out
    const learningFilter = within(skillsSection).getByRole('button', { name: 'Currently Learning' });
    fireEvent.click(learningFilter);

    expect(within(skillsSection).getByText('OWASP Top 10')).toBeInTheDocument();
    expect(within(skillsSection).queryByText('TCP/IP')).not.toBeInTheDocument();

    // Reset filter to All Skills
    fireEvent.click(within(skillsSection).getByRole('button', { name: 'All Skills' }));
    expect(within(skillsSection).getByText('TCP/IP')).toBeInTheDocument();
  });

  it('opens RT CYBER project details (sections A-G) with honest source verification notice and closes cleanly', () => {
    render(<App />);

    const rtCyberSection = document.getElementById('rt-cyber')!;
    const detailsBtn = within(rtCyberSection).getByRole('button', { name: /View Project Details/i });
    fireEvent.click(detailsBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /A\. Project Introduction/i })).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /B\. Tools and Technologies/i })).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /C\. Features/i })).toBeInTheDocument();
    expect(within(dialog).getByText(/Source Verification Pending/i)).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /D\. Technical Implementation/i })).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /E\. Screenshots Gallery/i })).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /F\. Installation and Usage/i })).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /G\. Learning Outcomes/i })).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: /Back to Portfolio/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens reusable ProjectDetailsModal and configurable repository/social notices', () => {
    render(<App />);

    const projectsSection = document.getElementById('projects')!;
    const detailButtons = within(projectsSection).getAllByRole('button', { name: /Project Details/i });
    fireEvent.click(detailButtons[1]); // Upcoming Project Template card

    const projectDialog = screen.getByRole('dialog');
    expect(within(projectDialog).getByText(/Upcoming Security \/ Networking Project/i)).toBeInTheDocument();
    fireEvent.click(within(projectDialog).getByRole('button', { name: /^Close$/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Configurable GitHub / LinkedIn notices
    const contactSection = document.getElementById('contact')!;
    fireEvent.click(within(contactSection).getByRole('button', { name: /LinkedIn/i }));
    expect(screen.getByText(/LinkedIn Profile URL Not Configured/i)).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('updates learning roadmap inspector, mobile drawer, and contact form validation', () => {
    render(<App />);

    // Roadmap interaction
    const stage6Btn = screen.getByRole('button', { name: /OWASP Top 10/i });
    fireEvent.click(stage6Btn);
    expect(screen.getByText(/Stage 06 of 07/i)).toBeInTheDocument();

    // Mobile nav toggle & close on click
    const menuToggle = screen.getByRole('button', { name: /Open navigation menu/i });
    fireEvent.click(menuToggle);
    const mobileMenu = document.getElementById('mobile-nav-menu')!;
    expect(mobileMenu).toBeInTheDocument();
    fireEvent.click(within(mobileMenu).getByRole('link', { name: 'Labs' }));
    expect(document.getElementById('mobile-nav-menu')).not.toBeInTheDocument();

    // Contact form validation: empty submit shows errors
    const submitBtn = screen.getByRole('button', { name: /Prepare & Send Message/i });
    fireEvent.click(submitBtn);
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please provide a valid email address/i)).toBeInTheDocument();

    // Valid submit prepares mailto draft
    fireEvent.change(screen.getByLabelText('Your Name'), { target: { value: 'Alex Tester' } });
    fireEvent.change(screen.getByLabelText('Email Address'), { target: { value: 'alex@example.com' } });
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Portfolio QA' } });
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Verifying contact form validation works properly.' },
    });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/Validation Passed — Message Ready/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open in Email Client/i })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:thansimahamed123@gmail.com')
    );
  });
});
