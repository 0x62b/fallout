class ShowcaseController < ApplicationController
  allow_unauthenticated_access only: %i[index] # Public project showcase, no account required
  allow_trial_access only: %i[index] # Trial users can browse the showcase before verifying
  skip_onboarding_redirect only: %i[index] # Showcase is viewable before onboarding completes
  skip_after_action :verify_authorized, only: %i[index] # No authorizable resource — data comes from static files
  skip_after_action :verify_policy_scoped, only: %i[index] # No policy-scoped collection

  DATA_DIR = Rails.root.join("public", "showcase")

  def index
    render inertia: "showcase/index", props: { projects: projects }
  end

  private

  def projects
    repos = read_lines("github_repos.txt")
    banners = read_lines("banner_images.txt")
    videos = read_lines("demo_videos.txt")

    count = [ repos.size, banners.size, videos.size ].max
    Array.new(count) do |i|
      {
        id: i,
        name: project_name_for(repos[i]),
        repo_url: repos[i],
        banner_url: banners[i],
        video_url: videos[i]
      }
    end
  end

  def read_lines(filename)
    path = DATA_DIR.join(filename)
    return [] unless path.exist?

    File.readlines(path, chomp: true).map(&:strip).reject(&:blank?)
  end

  def project_name_for(repo_url)
    return "Untitled project" if repo_url.blank?

    repo_url.to_s.split("/").last.to_s.tr("-_", " ").split.map(&:capitalize).join(" ").presence || "Untitled project"
  end
end
